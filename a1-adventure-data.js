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
    [
      "Guten Tag! Ich hätte gern einen Kaffee. Der Kaffee kostet drei Euro fünfzig.",
      "Was kostet der Kaffee?",
      "3,50 €",
      "3,15 €",
      "5,30 €"
    ],
    [
      "Hallo, ich heiße Maria und wohne in Köln.",
      "Wo wohnt Maria?",
      "Köln",
      "Bonn",
      "Berlin"
    ],
    [
      "Ich komme heute um acht Uhr abends nach Hause.",
      "Wann kommt die Person nach Hause?",
      "20 Uhr",
      "19 Uhr",
      "21 Uhr"
    ],
    [
      "Zum Frühstück esse ich Brot und Käse.",
      "Was isst die Person zum Frühstück?",
      "Brot und Käse",
      "Kuchen und Obst",
      "Reis und Gemüse"
    ],
    [
      "Mein Bruder arbeitet in einer Bank.",
      "Wo arbeitet der Bruder?",
      "In einer Bank",
      "In einer Schule",
      "Im Krankenhaus"
    ],
    [
      "Ich kaufe zwei Äpfel und drei Birnen.",
      "Wie viele Birnen kauft die Person?",
      "Drei",
      "Zwei",
      "Fünf"
    ],
    [
      "Am Samstag spiele ich Fußball mit Freunden.",
      "Wann spielt die Person Fußball?",
      "Samstag",
      "Sonntag",
      "Montag"
    ],
    [
      "Notieren Sie bitte diese acht Ziffern: null eins sieben sechs, zwei vier neun drei.",
      "Welche acht Ziffern hören Sie?",
      "0176 2493",
      "0716 2493",
      "0176 2943"
    ],
    [
      "Ich fahre mit dem Bus zur Arbeit.",
      "Wie fährt die Person zur Arbeit?",
      "Mit dem Bus",
      "Mit dem Zug",
      "Mit dem Fahrrad"
    ],
    [
      "Ich möchte ein Zimmer für zwei Personen.",
      "Für wie viele Personen ist das Zimmer?",
      "Zwei",
      "Eine",
      "Drei"
    ]
  ],
  [
    [
      "Achtung, der Zug nach Berlin hat heute zehn Minuten Verspätung.",
      "Wie viel Verspätung hat der Zug?",
      "10 Minuten",
      "20 Minuten",
      "30 Minuten"
    ],
    [
      "Achtung, der nächste Bus kommt in fünf Minuten.",
      "Wann kommt der nächste Bus?",
      "In fünf Minuten",
      "In zehn Minuten",
      "In fünfzehn Minuten"
    ],
    [
      "Liebe Fluggäste, der Flug nach München startet heute um sechzehn Uhr.",
      "Wann startet der Flug?",
      "16 Uhr",
      "15 Uhr",
      "17 Uhr"
    ],
    [
      "Liebe Kunden, der Supermarkt schließt heute um neunzehn Uhr.",
      "Wann schließt der Supermarkt?",
      "19 Uhr",
      "17 Uhr",
      "20 Uhr"
    ],
    [
      "Der Deutschkurs beginnt heute nicht um neun, sondern um zehn Uhr.",
      "Wann beginnt der Deutschkurs?",
      "10 Uhr",
      "9 Uhr",
      "11 Uhr"
    ],
    [
      "Liebe Besucher, der Eintritt ins Museum kostet heute acht Euro.",
      "Was kostet der Eintritt?",
      "8 €",
      "18 €",
      "6 €"
    ],
    [
      "Achtung, das Schwimmbad schließt heute um achtzehn Uhr.",
      "Wann schließt das Schwimmbad?",
      "18 Uhr",
      "16 Uhr",
      "20 Uhr"
    ],
    [
      "Die Bibliothek bleibt am Montag geschlossen.",
      "Wann ist die Bibliothek geschlossen?",
      "Montag",
      "Dienstag",
      "Freitag"
    ],
    [
      "Liebe Gäste, eine Kinokarte kostet heute neun Euro.",
      "Was kostet eine Kinokarte?",
      "9 €",
      "6 €",
      "12 €"
    ],
    [
      "Liebe Besucher, die Besuchszeit im Krankenhaus beginnt um vierzehn Uhr.",
      "Wann beginnt die Besuchszeit im Krankenhaus?",
      "14 Uhr",
      "12 Uhr",
      "16 Uhr"
    ]
  ],
  [
    [
      "Hallo, hier ist Mama. Ruf mich bitte heute Abend an.",
      "Wann soll die Person zurückrufen?",
      "Heute Abend",
      "Morgen früh",
      "Am Mittag"
    ],
    [
      "Hallo, ich habe deine Schlüssel. Ich komme morgen um zehn Uhr vorbei.",
      "Wann kommt die Person vorbei?",
      "Morgen um 10 Uhr",
      "Heute um 10 Uhr",
      "Morgen um 12 Uhr"
    ],
    [
      "Guten Tag, hier ist die Arztpraxis. Ihr Termin ist am Dienstag um zehn Uhr.",
      "Wann ist der Termin?",
      "Dienstag, 10 Uhr",
      "Montag, 10 Uhr",
      "Dienstag, 12 Uhr"
    ],
    [
      "Hallo Paul, wir treffen uns vor dem Café, nicht vor dem Kino.",
      "Wo treffen sie sich?",
      "Vor dem Café",
      "Vor dem Kino",
      "Im Park"
    ],
    [
      "Guten Tag, ich bringe Ihr Paket heute um drei Uhr.",
      "Wann kommt das Paket?",
      "Um 3 Uhr",
      "Um 4 Uhr",
      "Um 5 Uhr"
    ],
    [
      "Hallo, hier ist Frau Weber aus dem Büro. Die Besprechung beginnt morgen um neun Uhr.",
      "Wann beginnt die Besprechung?",
      "Morgen um 9 Uhr",
      "Heute um 9 Uhr",
      "Morgen um 10 Uhr"
    ],
    [
      "Hallo Lara, ich komme am Freitag mit dem Zug. Bitte hole mich um sechs Uhr ab.",
      "Wann soll Lara die Person abholen?",
      "Freitag, 6 Uhr",
      "Samstag, 6 Uhr",
      "Freitag, 7 Uhr"
    ],
    [
      "Guten Tag, hier ist die Bibliothek. Ihr Buch ist da. Sie können es morgen abholen.",
      "Wann kann man das Buch abholen?",
      "Morgen",
      "Heute Abend",
      "Nächste Woche"
    ],
    [
      "Guten Tag, hier ist der Reparaturservice. Ihre Waschmaschine ist am Donnerstag fertig.",
      "Wann ist die Waschmaschine fertig?",
      "Donnerstag",
      "Dienstag",
      "Freitag"
    ],
    [
      "Guten Tag, hier ist das Hotel Rose. Ihr Zimmer ist ab vierzehn Uhr frei.",
      "Ab wann ist das Zimmer frei?",
      "14 Uhr",
      "12 Uhr",
      "16 Uhr"
    ]
  ],
  [
    [
      "Guten Tag! Was kostet ein Cappuccino? Ein Cappuccino kostet vier Euro zwanzig.",
      "Was kostet der Cappuccino?",
      "4,20 €",
      "4,12 €",
      "2,40 €"
    ],
    [
      "Guten Morgen! Ich hätte gern vier Brötchen, bitte. Sehr gern.",
      "Wie viele Brötchen möchte die Person?",
      "Vier",
      "Zwei",
      "Sechs"
    ],
    [
      "Hallo Frau Müller, haben Sie morgen Zeit? Ja, am Nachmittag.",
      "Wann hat Frau Müller Zeit?",
      "Morgen Nachmittag",
      "Heute Abend",
      "Morgen Vormittag"
    ],
    [
      "Guten Tag, was kostet eine Fahrkarte zum Bahnhof? Zwei Euro achtzig.",
      "Was kostet die Fahrkarte?",
      "2,80 €",
      "2,18 €",
      "3,80 €"
    ],
    [
      "Guten Tag, ich hätte gern ein Kilo Tomaten. Natürlich, gern.",
      "Wie viele Kilo Tomaten möchte die Person kaufen?",
      "Ein Kilo",
      "Zwei Kilo",
      "Ein halbes Kilo"
    ],
    [
      "Guten Abend. Wann gibt es Frühstück im Hotel? Ab sieben Uhr.",
      "Wann gibt es Frühstück?",
      "Ab 7 Uhr",
      "Ab 8 Uhr",
      "Ab 9 Uhr"
    ],
    [
      "Wann haben wir Deutschunterricht? Morgen um zehn Uhr.",
      "Wann ist der Deutschunterricht?",
      "Morgen um 10 Uhr",
      "Heute um 10 Uhr",
      "Morgen um 9 Uhr"
    ],
    [
      "Entschuldigung, wann schließt die Apotheke? Heute um achtzehn Uhr.",
      "Wann schließt die Apotheke?",
      "18 Uhr",
      "16 Uhr",
      "19 Uhr"
    ],
    [
      "Entschuldigung, ist der Bahnhof weit weg? Nein, fünf Minuten zu Fuß.",
      "Wie lange geht man zum Bahnhof?",
      "5 Minuten",
      "10 Minuten",
      "15 Minuten"
    ],
    [
      "Guten Tag, was kostet diese Karte? Zwei Euro, bitte.",
      "Was kostet die Karte?",
      "2 €",
      "3 €",
      "4 €"
    ]
  ]
];
const dialogueTurns=[["Guten Tag! Was kostet ein Cappuccino?","Ein Cappuccino kostet vier Euro zwanzig."],["Guten Morgen! Ich hätte gern vier Brötchen, bitte.","Sehr gern."],["Hallo Frau Müller, haben Sie morgen Zeit?","Ja, am Nachmittag."],["Guten Tag, was kostet eine Fahrkarte zum Bahnhof?","Zwei Euro achtzig."],["Guten Tag, ich hätte gern ein Kilo Tomaten.","Natürlich, gern."],["Guten Abend. Wann gibt es Frühstück im Hotel?","Ab sieben Uhr."],["Wann haben wir Deutschunterricht?","Morgen um zehn Uhr."],["Entschuldigung, wann schließt die Apotheke?","Heute um achtzehn Uhr."],["Entschuldigung, ist der Bahnhof weit weg?","Nein, fünf Minuten zu Fuß."],["Guten Tag, was kostet diese Karte?","Zwei Euro, bitte."]];
const listening=audioData.map((level,li)=>level.map(([script,prompt,answer,b,c],i)=>q(prompt,answer,[b,c],{kind:"audio",audio:script,detail:script,...(li===3?{dialogue:dialogueTurns[i]}:{})})));
window.ADVENTURE={clock:[number,time,date,prices],city:cityQuestions,listen:listening,icons:Object.fromEntries(places.map((p,i)=>[p,icons[i]]))};
})();