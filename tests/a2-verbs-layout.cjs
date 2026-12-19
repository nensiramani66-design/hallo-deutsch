/* A2 verb-only layout, navigation, content and practice regression tests.
   Invoked from tests/a2-browser.cjs using the existing Playwright browser. */
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const context=vm.createContext({window:{}});
vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../a2-verbs-data.js'),'utf8'),context);
const data=JSON.parse(JSON.stringify(context.window.A2_VERBS));
const groups=['all','regular','strong','separable','reflexive','preposition','modal','auxiliary','irregular'];
const langs=['en','de','hi','gu'], subset=g=>data.filter(r=>g==='all'||r.tags.includes(g));
const route=g=>groups.indexOf(g)<6?'a2-verbs-'+g+'.html':'a2-verbs.html?group='+g;
async function assertFit(page, label) {
  const size=await page.evaluate(()=>{
    const v=document.documentElement.clientWidth;
    const rects=[...document.querySelectorAll('main,.top,.panel,.categories,.category,.records,.record,.table-scroll,.practice-settings,.quiz,.field,.view-bar,.pagination')]
      .filter(e=>e.getClientRects().length).map(e=>({name:e.id||e.className,left:e.getBoundingClientRect().left,right:e.getBoundingClientRect().right}));
    return {viewport:v,scroll:document.documentElement.scrollWidth,bad:rects.filter(r=>r.left< -1||r.right>v+1)};
  });
  assert.ok(size.scroll<=size.viewport+1,label+' page horizontal overflow: '+JSON.stringify(size));
  assert.deepEqual(size.bad,[],label+' content overflow');
}
module.exports=async function testVerbs(browser,base) {
  let visits=0;
  for(const width of [320,390,768,1024,1440,1920]){
    const page=await browser.newPage({viewport:{width,height:900}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const go=async p=>{await page.goto(base+p);await page.waitForLoadState('domcontentloaded');visits++};
    await go('a2-verbs.html');
    assert.equal(await page.locator('#categories .category').count(),11);
    await assertFit(page,width+' landing');
    for(const g of groups){
      const pool=subset(g);
      await go(route(g));
      await page.locator('#browse').waitFor();
      assert.equal(await page.locator('#groupSelect').inputValue(),g);
      assert.match(await page.locator('#count').innerText(),new RegExp('^'+pool.length+' / '+pool.length));
      assert.equal(await page.locator('#tableView').getAttribute('aria-pressed'),String(width>1050));
      await assertFit(page,width+' '+g+' default');
      // Both views work at every size and display the same page of real data.
      await page.locator('#tableView').click();
      assert.equal(await page.locator('tbody tr').count(),Math.min(20,pool.length));
      assert.equal(await page.locator('.record').count(),0);
      assert.deepEqual(await page.locator('tbody tr').first().locator('th,td').allTextContents(),[pool[0].verb,...pool[0].forms,pool[0].past,pool[0].perfect,pool[0].meaning[0]]);
      await assertFit(page,width+' '+g+' table');
      const sc=page.locator('.table-scroll');
      if(width<1050)assert.ok(await sc.evaluate(e=>e.scrollWidth>e.clientWidth));
      await page.locator('tbody tr th button').first().click();
      assert.equal(await page.locator('#cardView').getAttribute('aria-pressed'),'true');
      assert.equal(await page.locator('table').count(),0);
      const detail=page.locator('.record[open]').first();
      assert.equal(await detail.locator('.chip strong').nth(0).innerText(),pool[0].forms[0]);
      assert.equal(await detail.locator('.chip strong').nth(6).innerText(),pool[0].past);
      assert.equal(await detail.locator('.chip strong').nth(7).innerText(),pool[0].perfect);
      assert.equal(await detail.locator('p.example').first().innerText(),pool[0].example);
      await assertFit(page,width+' '+g+' expanded');
      // Search the entire group, not just the current page.
      await page.locator('#search').fill(pool.at(-1).verb);
      assert.ok(await page.locator('summary > span:first-child').allTextContents().then(x=>x.includes(pool.at(-1).verb)));
      await page.locator('#search').fill('zzzz-no-such-verb');
      assert.equal(await page.locator('.empty').count(),1);
      await page.locator('#search').fill('');
      // Confirm all 161 rows and their translations remain reachable.
      if(g==='all'){
        await page.locator('#tableView').click();
        const seen=[];
        for(let start=0;start<data.length;start+=20){
          const expected=data.slice(start,start+20);
          const actual=await page.locator('tbody tr').evaluateAll(rs=>rs.map(r=>Array.from(r.cells,c=>c.textContent)));
          assert.deepEqual(actual,expected.map(r=>[r.verb,...r.forms,r.past,r.perfect,r.meaning[0]]));
          seen.push(...actual.map(r=>r[0]));
          if(start+20<data.length)await page.locator('#pagerTop button').last().click();
        }
        assert.equal(new Set(seen).size,161);
        await page.locator('#pagerTop button').first().click();
        assert.equal(await page.locator('tbody tr').first().locator('th').innerText(),data[140].verb);
        await page.locator('#search').fill('');
        await page.locator('#search').fill('absagen');
        await page.locator('#cardView').click();
        for(const [i,lang] of langs.entries()){
          await page.locator('#lang').selectOption(lang);
          await page.locator('.record summary').first().click();
          // Clicking may collapse a previously opened record; open if necessary.
          if(!await page.locator('.record').first().evaluate(e=>e.open))await page.locator('.record summary').first().click();
          assert.equal(await page.locator('.record summary .muted').first().innerText(),data[0].meaning[i]);
          await assertFit(page,width+' '+lang+' expanded');
          await page.locator('#tableView').click();
          assert.equal(await page.locator('tbody tr').first().locator('td').last().innerText(),data[0].meaning[i]);
          await assertFit(page,width+' '+lang+' table');
          await page.locator('#cardView').click();
        }
        await page.locator('#lang').selectOption('en');
      }
      await page.locator('#group-practice').click();
      await page.waitForURL(/a2-verbs-practice/);
      assert.equal(await page.locator('#practice').isVisible(),true);
      assert.equal(await page.locator('#question').textContent().then(v=>pool.some(r=>r.verb===v)),true);
      await assertFit(page,width+' '+g+' practice');
      // Each supported tense: choose a wrong answer, then the correct answer.
      for(const field of ['present','past','perfect']){
        await page.locator('#practice-tense').selectOption(field);
        await page.locator('#practice-new').click();
        const verb=await page.locator('#question').textContent();
        const row=pool.find(r=>r.verb===verb);
        assert.ok(row);
        const correct=field==='present'?row.forms[2]:row[field];
        const buttons=page.locator('#options button');
        assert.equal(await buttons.count(),3);
        const values=await buttons.allTextContents();
        assert.equal(new Set(values).size,3);
        const index=values.indexOf(correct);
        assert.ok(index>=0);
        await buttons.nth((index+1)%3).click();
        assert.equal(await page.locator('#feedback.is-wrong').count(),1);
        assert.equal(await page.locator('#next').isDisabled(),true);
        await buttons.nth(index).click();
        assert.equal(await page.locator('#feedback.is-correct').count(),1);
        assert.equal(await page.locator('#options button.is-correct').textContent(),correct);
        assert.equal(await page.locator('#next').isEnabled(),true);
        await assertFit(page,width+' '+g+' '+field+' feedback');
        await page.locator('#next').click();
        assert.match(await page.locator('#progress').textContent(),/^2 \/ /);
        await page.locator('#practice-previous').click();
        assert.equal(await page.locator('#question').textContent(),verb);
        assert.equal(await page.locator('#feedback.is-correct').count(),1);
      }
    }
    // Complete a short auxiliary session, review mistakes and start again.
    await go('a2-verbs-practice.html?category=auxiliary');
    await page.locator('#practice-tense').selectOption('perfect');
    await page.locator('#practice-new').click();
    for(let i=0;i<subset('auxiliary').length;i++){
      const verb=await page.locator('#question').textContent();
      const correct=data.find(r=>r.verb===verb).perfect;
      const btn=page.locator('#options button');
      const vals=await btn.allTextContents();
      if(i===0)await btn.nth((vals.indexOf(correct)+1)%3).click();
      await btn.nth(vals.indexOf(correct)).click();
      await page.locator('#next').click();
    }
    assert.equal(await page.locator('.verb-review .record').count(),1);
    await page.locator('.verb-review > button').click();
    assert.match(await page.locator('#progress').textContent(),/^1 \/ 1$/);
    await page.reload();
    assert.match(await page.locator('#progress').textContent(),/^1 \/ 1$/);
    assert.deepEqual(errors,[],width+'px A2 verb browser errors');
    await page.close();
    console.log(width+'px: A2 verb categories, all 161 table rows, four languages, practice and layout checks passed.');
  }
  console.log('A2 verbs: '+visits+' direct page visits plus group practice navigation. All six viewport sizes passed.');
};
