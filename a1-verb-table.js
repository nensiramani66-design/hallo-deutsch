(() => {
  const groups = window.A1_VERB_GROUPS || {};
  const groupKey = new URLSearchParams(window.location.search).get("group") || document.body.dataset.verbGroup || "normal";
  const group = groups[groupKey];
  const title = document.getElementById("table-title");
  const description = document.getElementById("table-description");
  const head = document.getElementById("pdf-table-head");
  const body = document.getElementById("pdf-table-body");
  const search = document.getElementById("table-search");
  const count = document.getElementById("table-count");
  const empty = document.getElementById("table-empty");
  const continueLink = document.getElementById("continue-to-examples");

  if (!group) {
    title.textContent = "Verb group not found";
    description.textContent = "Please return to the A1 verb groups and choose a table.";
    document.querySelector(".verb-list-panel").hidden = true;
    return;
  }

  title.textContent = group.title;
  description.textContent = group.description;
  const columns=["Infinitive","ich","du","er / sie / es","wir","ihr","sie / Sie","Perfekt","Meaning"].map((label,i)=>[label,i]);
  const rows=group.verbs.map(row=>{const v=window.A1_BUILD_VERB(groupKey,row,window.A1_VERB_DETAILS);return [v.infinitive,v.forms[0],v.forms[1],v.forms[2],v.forms[5],v.forms[6],v.forms[7],(v.auxiliary==="sein"?"ist ":"hat ")+v.participle,v.meaning];});
  document.querySelector(".pdf-table-scroll table").dataset.columns = String(columns.length);
  document.title = group.title + " Table | Hallo Deutsch A1";
  continueLink.href = "a1-verbs-" + groupKey + ".html";

  columns.forEach(([label]) => {
    const th = document.createElement("th");
    th.scope = "col";
    th.textContent = label;
    head.append(th);
  });

  const render = () => {
    const query = search.value.trim().toLocaleLowerCase();
    const matches = rows.filter(row => row.some(value => String(value).toLocaleLowerCase().includes(query)));
    body.replaceChildren();
    matches.forEach(row => {
      const tr = document.createElement("tr");
      columns.forEach(([label, index]) => {
        const td = document.createElement("td");
        td.textContent = row[index] ?? "";
        td.dataset.label=label;
        if(index<8){td.lang="de";td.translate=false;}
        tr.append(td);
      });
      body.append(tr);
    });
    count.textContent = matches.length + (matches.length === 1 ? " verb" : " verbs");
    empty.hidden = matches.length !== 0;
  };

  search.addEventListener("input", render);
  render();
})();
