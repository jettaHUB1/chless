const lessons=[
["Ripasso tattico e sicurezza del Re","Controlla il centro, sviluppa i pezzi e arrocca. Evita attacchi prematuri e controlla sempre i pezzi indifesi.","Crea una posizione con Re al centro e poi migliorala con sviluppo e arrocco."],
["Il valore dei pezzi","I valori aiutano a valutare gli scambi, ma posizione e attività possono cambiare tutto.","Prepara tre scambi e valuta se sono favorevoli, pari o sfavorevoli."],
["Attacco doppio e forchetta","Una mossa crea due minacce. Il cavallo è ideale perché salta e colpisce case inattese.","Costruisci una forchetta di cavallo contro Re e donna."],
["Inchiodatura","Un pezzo inchiodato non può muoversi senza esporre un pezzo più importante.","Crea un'inchiodatura assoluta e una relativa."],
["Attacco di scoperta","Un pezzo si sposta e libera l'attacco di un altro pezzo.","Crea una posizione con torre dietro cavallo e trova una scoperta."],
["Finali base","Nel finale il Re diventa attivo. La torre taglia lo spazio al Re avversario.","Esercitati con Re e torre contro Re."],
["Pedoni passati","Un pedone passato può decidere un finale se sostenuto dal Re.","Crea un pedone passato e accompagnalo a promozione."],
["Piano di gioco","Ogni mossa deve avere un obiettivo: migliorare, attaccare o difendere.","Trova il pezzo peggiore e miglioralo."],
["Aperture per bambini","Conta capire centro, sviluppo e sicurezza più che memorizzare.","Gioca l'Apertura Italiana e spiega ogni mossa."],
["Torneo finale e analisi","Rivedere una partita trasforma gli errori in apprendimento.","Ricrea una partita e individua una buona mossa e un errore."]
];
const white="♔♕♖♗♘♙", black="♚♛♜♝♞♟"; const files=["a","b","c","d","e","f","g","h"];
const initial={a1:"♖",b1:"♘",c1:"♗",d1:"♕",e1:"♔",f1:"♗",g1:"♘",h1:"♖",a2:"♙",b2:"♙",c2:"♙",d2:"♙",e2:"♙",f2:"♙",g2:"♙",h2:"♙",a7:"♟",b7:"♟",c7:"♟",d7:"♟",e7:"♟",f7:"♟",g7:"♟",h7:"♟",a8:"♜",b8:"♞",c8:"♝",d8:"♛",e8:"♚",f8:"♝",g8:"♞",h8:"♜"};
let selected="♔", dragged=null, currentLesson=1;
function color(p){return white.includes(p)?"w":black.includes(p)?"b":null}
function type(p){return {"♔":"k","♚":"k","♕":"q","♛":"q","♖":"r","♜":"r","♗":"b","♝":"b","♘":"n","♞":"n","♙":"p","♟":"p"}[p]||""}
function parse(s){return {f:s.charCodeAt(0)-97,r:+s[1]}} function name(f,r){return String.fromCharCode(97+f)+r}
function sq(n){return document.querySelector(`.sq[data-square="${n}"]`)} function piece(el){return el?.querySelector(".piece")?.textContent||""}
function setPiece(el,p){el.innerHTML=""; if(!p)return; let d=document.createElement("div"); d.className="piece"; d.textContent=p; d.draggable=true; d.ondragstart=e=>{dragged={from:el.dataset.square,p}; e.dataTransfer.setData("text/plain",p)}; el.appendChild(d)}
function pathClear(a,b){let A=parse(a),B=parse(b),df=Math.sign(B.f-A.f),dr=Math.sign(B.r-A.r),f=A.f+df,r=A.r+dr; while(f!==B.f||r!==B.r){if(piece(sq(name(f,r))))return false; f+=df;r+=dr} return true}
function legal(from,to,p){let A=parse(from),B=parse(to),df=B.f-A.f,dr=B.r-A.r,adf=Math.abs(df),adr=Math.abs(dr),tp=piece(sq(to)); if(tp&&color(tp)===color(p))return false; let t=type(p);
 if(t==="k")return adf<=1&&adr<=1;
 if(t==="q")return ((df===0||dr===0)||adf===adr)&&pathClear(from,to);
 if(t==="r")return (df===0||dr===0)&&pathClear(from,to);
 if(t==="b")return adf===adr&&pathClear(from,to);
 if(t==="n")return (adf===1&&adr===2)||(adf===2&&adr===1);
 if(t==="p"){let dir=color(p)==="w"?1:-1,start=color(p)==="w"?2:7;if(df===0&&dr===dir&&!tp)return true;if(df===0&&dr===2*dir&&A.r===start&&!tp&&!piece(sq(name(A.f,A.r+dir))))return true;if(adf===1&&dr===dir&&tp&&color(tp)!==color(p))return true}
 return false}
function buildBoard(){let b=document.getElementById("board"); if(!b)return; b.innerHTML=""; b.appendChild(coord(""));files.forEach(f=>b.appendChild(coord(f)));b.appendChild(coord(""));
 for(let r=8;r>=1;r--){b.appendChild(coord(r));for(let f=0;f<8;f++){let e=document.createElement("div"),s=name(f,r);e.className="sq "+(((r+f)%2)?"light":"dark");e.dataset.square=s;e.onclick=()=>setPiece(e,selected);e.ondragover=ev=>ev.preventDefault();e.ondrop=ev=>{ev.preventDefault(); if(dragged&&legal(dragged.from,s,dragged.p)){let final=dragged.p;if(type(final)==="p"&&((color(final)==="w"&&parse(s).r===8)||(color(final)==="b"&&parse(s).r===1)))final=color(final)==="w"?"♕":"♛";setPiece(e,final);setPiece(sq(dragged.from),"");note("Mossa eseguita","ok")}else note("Mossa illegale","error")};b.appendChild(e)}b.appendChild(coord(r))}
 b.appendChild(coord(""));files.forEach(f=>b.appendChild(coord(f)));b.appendChild(coord("")); loadBoard()}
function coord(x){let e=document.createElement("div");e.className="coord";e.textContent=x;return e}
function note(t,c){let n=document.getElementById("note"); if(n){n.className="note "+(c||"");n.textContent=t}}
function resetBoard(){clearBoard();Object.entries(initial).forEach(([s,p])=>setPiece(sq(s),p))}
function clearBoard(){document.querySelectorAll(".sq").forEach(e=>setPiece(e,""))}
function saveBoard(){let d={};document.querySelectorAll(".sq").forEach(e=>{let p=piece(e);if(p)d[e.dataset.square]=p});localStorage.setItem("board-"+currentLesson,JSON.stringify(d));note("Posizione salvata","ok")}
function loadBoard(){let raw=localStorage.getItem("board-"+currentLesson);if(raw)Object.entries(JSON.parse(raw)).forEach(([s,p])=>setPiece(sq(s),p))}
function buildPicker(){let p=document.getElementById("picker"); if(!p)return; ["♔","♕","♖","♗","♘","♙","♚","♛","♜","♝","♞","♟",""].forEach(x=>{let b=document.createElement("button");b.textContent=x||"Vuota";if(black.includes(x))b.className="black";b.onclick=()=>{selected=x;document.querySelectorAll("#picker button").forEach(q=>q.classList.remove("selected"));b.classList.add("selected");note("Pezzo selezionato: "+(x||"Vuota"))};p.appendChild(b)});p.firstChild.classList.add("selected")}
function initLessonPage(){let n=+(new URLSearchParams(location.search).get("n")||1);currentLesson=n;let l=lessons[n-1];document.getElementById("lessonTitle").textContent="Lezione "+n+": "+l[0];document.getElementById("lessonDesc").textContent=l[1];document.getElementById("deepText").textContent=l[1];document.getElementById("exercise").textContent=l[2];buildPicker();buildBoard()}
function completeLesson(){let a=JSON.parse(localStorage.getItem("completed")||"[]");if(!a.includes(currentLesson))a.push(currentLesson);localStorage.setItem("completed",JSON.stringify(a));note("Lezione completata","ok")}
function saveStudentName(){localStorage.setItem("studentName",document.getElementById("studentName").value);initStudentArea()}
function initStudentArea(){let n=document.getElementById("studentName");if(n)n.value=localStorage.getItem("studentName")||"";let c=JSON.parse(localStorage.getItem("completed")||"[]").length;let p=document.getElementById("progress");if(p)p.textContent=c+" lezioni completate su 10"}
function exportData(){document.getElementById("dataBox").value=JSON.stringify({...localStorage},null,2)}
function importData(){try{let d=JSON.parse(document.getElementById("dataBox").value);Object.entries(d).forEach(([k,v])=>localStorage.setItem(k,v));alert("Dati importati")}catch(e){alert("JSON non valido")}}
if("serviceWorker" in navigator){navigator.serviceWorker.register("service-worker.js").catch(()=>{})}
