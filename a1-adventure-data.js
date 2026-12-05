/* Original independent A1 game questions. German prompts and answers are not translated. */
(()=>{
"use strict";
const q=(prompt,answer,distractors,extra={})=>({prompt,answer,options:[answer,...distractors],...extra});
const nums=["null","eins","zwei","drei","vier","fünf","sechs","sieben","acht","neun","zehn","elf","zwölf","dreizehn","vierzehn","fünfzehn","sechzehn","siebzehn","achtzehn","neunzehn"];
const tens=["","","zwanzig","dreißig","vierzig","fünfzig","sechzig","siebzig","achtzig","neunzig"];
const word=n=>n<20?nums[n]:n%10?(n%10===1?"ein":nums[n%10])+"und"+tens[Math.floor(n/10)]:tens[n/10];
const pad=n=>String(n).padStart(2,"0");
const number=[7,12,16,19,21,24,30,35,42,47,51,58,63,76,89].map((n,i)=>q("Welche Zahl ist das? "+word(n)+".",String(n),[String(n===7?17:n-1),String(n+3)],{audio:word(n),kind:"number",detail:word(n)+" = "+n}));
const hours=[1,2,3,4,5,6,7,8,9,10,11,12,2,5,9];
const minutes=[0,15,30,45,0,15,30,45,0,15,30,45,30,15,45];
const timeWord=(h,m)=>m===0?word(h).replace(/^eins$/,"ein")+" Uhr":m===15?"Viertel nach "+word(h):m===30?"halb "+word(h===12?1:h+1):"Viertel vor "+word(h===12?1:h+1);
const time=hours.map((h,i)=>{const m=minutes[i],answer=timeWord(h,m);return q("Wie spät ist es?",answer,[timeWord(h,(m+15)%60),timeWord(h===12?1:h+1,m)],{kind:"clock",h,m,detail:pad(h)+":"+pad(m)+" = "+answer});});
const months=["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
const dates=[["am ersten Januar","01.01."],["am zweiten Februar","02.02."],["am dritten März","03.03."],["am vierten April","04.04."],["am fünften Mai","05.05."],["am sechsten Juni","06.06."],["am siebten Juli","07.07."],["am achten August","08.08."],["am neunten September","09.09."],["am zehnten Oktober","10.10."],["am elften November","11.11."],["am zwölften Dezember","12.12."],["am fünfzehnten Mai","15.05."],["am zwanzigsten Juli","20.07."],["am einundzwanzigsten August","21.08."]];
const date=dates.map(([s,a],i)=>q("Welches Datum ist richtig? Der Termin ist "+s+".",a,[dates[(i+1)%15][1],dates[(i+4)%15][1]],{audio:"Der Termin ist "+s+".",kind:"date",detail:s+" = "+a}));
const money=[["drei Euro fünfzig","3,50 €","3,15 €","5,30 €"],["zwölf Euro","12,00 €","20,00 €","2,00 €"],["sieben Euro achtzig","7,80 €","8,70 €","7,18 €"],["fünfundzwanzig Euro","25,00 €","52,00 €","15,00 €"],["neun Euro neunzig","9,90 €","9,09 €","19,90 €"],["zwei Euro zehn","2,10 €","2,01 €","12,00 €"],["sechzehn Euro","16,00 €","60,00 €","6,00 €"],["vier Euro fünfundzwanzig","4,25 €","4,52 €","25,40 €"],["ein Euro fünfzig","1,50 €","1,15 €","5,10 €"],["achtunddreißig Euro","38,00 €","83,00 €","30,00 €"]];
const prices=money.map(([s,a,b,c])=>q("Was kostet das Ticket? "+s+".",a,[b,c],{audio:"Das Ticket kostet "+s+".",kind:"price",detail:s+" = "+a})).concat([
["null eins sieben sechs","0176","0716","0167"],["zwei vier neun drei","2493","2943","2439"],["acht null fünf zwei","8052","8502","8025"],["drei sieben eins neun","3719","3179","3791"],["null eins fünf eins","0151","0511","0115"]
].map(([s,a,b,c])=>q("Wie lautet die Nummer? "+s+".",a,[b,c],{audio:s,kind:"number",detail:s+" = "+a})));
const places=["Bahnhof","Bäckerei","Apotheke","Supermarkt","Park","Post","Schule","Bank","Rathaus"];
const icons=["🚆","🥨","✚","🛒","🌳","✉","📚","€","🏛"];
const cityQuestions=[];
const directions=[["rechts",0,1],["links",0,-1],["geradeaus", -1,0]];
for(let l=0;l<3;l++){const tasks=[];for(let i=0;i<10;i++){
 const offset=(i*2+l*3)%9, map=Array.from({length:9},(_,j)=>places[(j+offset)%9]);
 const start=4+(i%3===0?3:0);let r=Math.floor(start/3),c=start%3;
 const first=i%2===0?1:-1;let target,phrase;
 if(l===0){target=start+first;phrase=first===1?"Gehen Sie nach rechts.":"Gehen Sie nach links.";}
 if(l===1){target=start-3+first;phrase="Gehen Sie geradeaus (nach oben), dann "+(first===1?"nach rechts.":"nach links.");}
 if(l===2){target=start+first-3;phrase="Gehen Sie zuerst "+(first===1?"nach rechts,":"nach links,")+" dann geradeaus (nach oben).";}
 tasks.push(q(phrase+" Wo sind Sie jetzt?",map[target],map.filter((_,k)=>k!==target&&k!==start).slice(0,2),{kind:"map",map,start,target,detail:phrase+" → "+map[target],audio:phrase}));
}cityQuestions.push(tasks);}
const signs=[
["Wo darf man nicht parken?","Parken verboten","Parkplatz","Eingang"],["Wo kann man Geld abheben?","Geldautomat","Ausgang","Kasse"],["Wo fährt der Bus ab?","Bushaltestelle","Apotheke","Bahnhofstraße"],["Wo darf man nicht hineingehen?","Zutritt verboten","Willkommen","Eingang"],["Wo kann man Brot kaufen?","Bäckerei","Post","Bank"],["Wo kann man Medikamente kaufen?","Apotheke","Rathaus","Park"],["Wo muss man warten?","Bitte warten","Bitte eintreten","Ausgang"],["Was bedeutet: Heute geschlossen?","Heute ist nicht geöffnet.","Heute ist länger geöffnet.","Heute gibt es Rabatt."],["Wo ist der Weg nach draußen?","Ausgang","Eingang","Kasse"],["Was bedeutet: Nur für Mitarbeiter?","Nur Mitarbeiter dürfen hinein.","Alle dürfen hinein.","Nur Kinder dürfen hinein."]
].map(([p,a,b,c])=>q(p,a,[b,c],{kind:"sign",detail:a}));
cityQuestions.push(signs);
const audioData=[
[
["Guten Tag! Ich hätte gern einen Kaffee. Der Kaffee kostet drei Euro fünfzig.","Was kostet der Kaffee?","3,50 €","3,15 €","5,30 €"],
["Hallo, ich heiße Maria und wohne in Köln.","Wo wohnt Maria?","Köln","Bonn","Berlin"],
["Ich komme heute um acht Uhr nach Hause.","Wann kommt die Person nach Hause?","8 Uhr","9 Uhr","10 Uhr"],
["Zum Frühstück esse ich Brot und Käse.","Was isst die Person zum Frühstück?","Brot und Käse","Kuchen und Obst","Reis und Gemüse"],
["Mein Bruder arbeitet in einer Bank.","Wo arbeitet der Bruder?","In einer Bank","In einer Schule","Im Krankenhaus"],
["Ich kaufe zwei Äpfel und drei Birnen.","Wie viele Birnen kauft die Person?","Drei","Zwei","Fünf"],
["Am Samstag spiele ich Fußball mit Freunden.","Wann spielt die Person Fußball?","Samstag","Sonntag","Montag"],
["Meine Telefonnummer ist null eins sieben sechs, zwei vier neun drei.","Welche Nummer hören Sie?","0176 2493","0716 2493","0176 2943"],
["Ich fahre mit dem Bus zur Arbeit.","Wie fährt die Person zur Arbeit?","Mit dem Bus","Mit dem Zug","Mit dem Fahrrad"],
["Ich möchte ein Zimmer für zwei Personen.","Für wie viele Personen ist das Zimmer?","Zwei","Eine","Drei"]
],[
["Achtung, der Zug nach Bonn fährt heute von Gleis fünf.","Von welchem Gleis fährt der Zug?","Gleis 5","Gleis 3","Gleis 8"],
["Der Supermarkt schließt heute um neunzehn Uhr.","Wann schließt der Supermarkt?","19 Uhr","17 Uhr","20 Uhr"],
["Der Bus Nummer zwölf fährt zum Hauptbahnhof.","Welche Busnummer hören Sie?","12","20","2"],
["Der Deutschkurs beginnt heute nicht um neun, sondern um zehn Uhr.","Wann beginnt der Kurs?","10 Uhr","9 Uhr","11 Uhr"],
["Heute kostet der Eintritt für Erwachsene acht Euro.","Was kostet der Eintritt?","8 €","18 €","6 €"],
["Die Bibliothek bleibt am Montag geschlossen.","Wann ist die Bibliothek geschlossen?","Montag","Dienstag","Freitag"],
["Der Zug nach Hamburg hat zwanzig Minuten Verspätung.","Wie viel Verspätung hat der Zug?","20 Minuten","12 Minuten","10 Minuten"],
["Bitte gehen Sie zur Kasse Nummer vier.","Zu welcher Kasse sollen Sie gehen?","Kasse 4","Kasse 5","Kasse 9"],
["Das Museum öffnet morgen um elf Uhr.","Wann öffnet das Museum morgen?","11 Uhr","12 Uhr","10 Uhr"],
["Der Aufzug ist kaputt. Bitte nehmen Sie die Treppe.","Was sollen Sie benutzen?","Die Treppe","Den Aufzug","Den Bus"]
],[
["Guten Tag, hier ist die Arztpraxis. Ihr Termin ist am Dienstag um zehn Uhr.","Wann ist der Termin?","Dienstag, 10 Uhr","Montag, 10 Uhr","Dienstag, 12 Uhr"],
["Hallo Lara, ich komme am Freitag mit dem Zug. Bitte hole mich um sechs Uhr ab.","Wann soll Lara die Person abholen?","Freitag, 6 Uhr","Samstag, 6 Uhr","Freitag, 7 Uhr"],
["Guten Tag, Ihr Fahrrad ist fertig. Sie können es morgen abholen.","Wann kann man das Fahrrad abholen?","Morgen","Heute Abend","Nächste Woche"],
["Hallo Paul, wir treffen uns vor dem Kino, nicht vor dem Café.","Wo treffen sie sich?","Vor dem Kino","Vor dem Café","Im Park"],
["Hier ist die Sprachschule. Der Unterricht findet heute in Raum zwölf statt.","In welchem Raum ist der Unterricht?","Raum 12","Raum 20","Raum 2"],
["Hallo, ich bin krank und komme heute nicht zur Arbeit.","Warum kommt die Person nicht?","Sie ist krank.","Sie hat Urlaub.","Sie hat Besuch."],
["Hallo, bring bitte Milch und Brot mit. Käse haben wir noch.","Was soll die Person kaufen?","Milch und Brot","Käse und Brot","Milch und Käse"],
["Guten Tag, Ihr Paket liegt bei der Post. Bitte bringen Sie Ihren Ausweis mit.","Was muss man mitbringen?","Den Ausweis","Die Fahrkarte","Das Handy"],
["Hallo, die Party ist jetzt am Sonntag. Samstag geht es leider nicht.","Wann ist die Party?","Sonntag","Samstag","Freitag"],
["Hier ist Hotel Rose. Ihr Zimmer ist ab vierzehn Uhr frei.","Ab wann ist das Zimmer frei?","14 Uhr","12 Uhr","16 Uhr"]
],[
["Entschuldigung, fährt der Bus zum Flughafen? Nein, Sie brauchen den Bus Nummer sieben.","Welchen Bus braucht die Person?","Nummer 7","Nummer 11","Nummer 17"],
["Möchten Sie Tee oder Kaffee? Tee, bitte, ohne Zucker.","Was möchte die Person?","Tee ohne Zucker","Kaffee ohne Zucker","Tee mit Zucker"],
["Ist die Wohnung teuer? Ja, sie kostet neunhundert Euro im Monat.","Wie viel kostet die Wohnung im Monat?","900 €","90 €","990 €"],
["Hast du morgen Zeit? Am Vormittag nicht, aber am Nachmittag.","Wann hat die Person Zeit?","Am Nachmittag","Am Vormittag","Heute Abend"],
["Kann ich mit Karte bezahlen? Leider nicht, nur bar.","Wie muss man bezahlen?","Bar","Mit Karte","Mit dem Handy"],
["Wo ist die Apotheke? Gleich neben der Bank.","Wo ist die Apotheke?","Neben der Bank","Gegenüber der Schule","Hinter dem Bahnhof"],
["Wann fährst du nach Berlin? Nicht heute, erst am Donnerstag.","Wann fährt die Person nach Berlin?","Donnerstag","Dienstag","Heute"],
["Wie lange dauert der Film? Eine Stunde und dreißig Minuten.","Wie lange dauert der Film?","90 Minuten","60 Minuten","30 Minuten"],
["Welche Jacke möchtest du? Die blaue, die rote ist zu klein.","Welche Jacke möchte die Person?","Die blaue","Die rote","Die grüne"],
["Kommt Anna zur Feier? Ja, aber sie kommt erst um halb acht.","Wann kommt Anna?","7:30 Uhr","8:30 Uhr","8:00 Uhr"]
]];
const listening=audioData.map(level=>level.map(([script,prompt,answer,b,c])=>q(prompt,answer,[b,c],{kind:"audio",audio:script,detail:script})));
window.ADVENTURE={clock:[number,time,date,prices],city:cityQuestions,listen:listening,icons:Object.fromEntries(places.map((p,i)=>[p,icons[i]]))};
})();