const bank = {
 world:[
  {q:"Qual seleção venceu o Campeonato do Mundo de 2022, no Qatar?",a:["França","Argentina","Croácia","Brasil"],c:1,d:"MÉDIO",h:"A final foi decidida nas grandes penalidades."},
  {q:"Qual clube é conhecido como 'The Reds' e joga em Anfield?",a:["Manchester United","Arsenal","Liverpool","Chelsea"],c:2,d:"FÁCIL",h:"O seu estádio fica na cidade dos Beatles."},
  {q:"Quem é o melhor marcador histórico da Liga dos Campeões da UEFA?",a:["Lionel Messi","Cristiano Ronaldo","Robert Lewandowski","Karim Benzema"],c:1,d:"MÉDIO",h:"É um avançado português, conhecido pela sua longevidade na competição."},
  {q:"Em que país nasceu o futebolista Kylian Mbappé?",a:["Bélgica","França","Camarões","Senegal"],c:1,d:"FÁCIL",h:"A sua selecção nacional é conhecida como Les Bleus."},
  {q:"Qual país organizou o primeiro Campeonato do Mundo de futebol, em 1930?",a:["Brasil","Itália","Uruguai","Argentina"],c:2,d:"DIFÍCIL",h:"O torneio inaugural aconteceu na América do Sul."},
  {q:"Que clube venceu a edição inaugural da Premier League, em 1992/93?",a:["Arsenal","Manchester United","Blackburn Rovers","Leeds United"],c:1,d:"DIFÍCIL",h:"Foi o primeiro título inglês da era Premier League."}
 ],
 africa:[
  {q:"Que selecção venceu o CAN de 2023, disputado na Costa do Marfim em 2024?",a:["Nigéria","Senegal","Costa do Marfim","Egipto"],c:2,d:"MÉDIO",h:"O país anfitrião conquistou o troféu numa final frente à Nigéria."},
  {q:"Qual é a selecção nacional conhecida como 'Os Leões Indomáveis'?",a:["Gana","Camarões","Marrocos","Mali"],c:1,d:"FÁCIL",h:"Samuel Eto'o é uma das maiores figuras da sua história."},
  {q:"Que país africano chegou às meias-finais do Mundial de 2022?",a:["Egipto","Marrocos","Tunísia","África do Sul"],c:1,d:"MÉDIO",h:"Foi a primeira selecção africana a alcançar essa fase."},
  {q:"Qual destes futebolistas é natural do Senegal?",a:["Riyad Mahrez","Sadio Mané","Mohamed Salah","Victor Osimhen"],c:1,d:"FÁCIL",h:"Foi estrela do Liverpool e do Bayern."},
  {q:"Qual país venceu o CAN de 2019?",a:["Argélia","Nigéria","Tunísia","Camarões"],c:0,d:"DIFÍCIL",h:"A final terminou com vitória por 1–0 frente ao Senegal."}
 ],
 angola:[
  {q:"Como é conhecida a selecção nacional de futebol de Angola?",a:["Mambas","Palancas Negras","Leões do Atlas","Estrelas Negras"],c:1,d:"FÁCIL",h:"O nome vem de um antílope símbolo do país."},
  {q:"Qual é o principal campeonato nacional de futebol de Angola?",a:["Girabola","Taça de Angola","Supertaça","Liga Provincial"],c:0,d:"FÁCIL",h:"É a competição que reúne os principais clubes do país."},
  {q:"Em que ano Angola participou pela primeira vez num Campeonato do Mundo de futebol sénior masculino?",a:["2002","2006","2010","2014"],c:1,d:"MÉDIO",h:"A estreia aconteceu na Alemanha."},
  {q:"Qual destas equipas é um clube histórico do futebol angolano?",a:["Petro de Luanda","Al Ahly","TP Mazembe","Mamelodi Sundowns"],c:0,d:"MÉDIO",h:"O clube é da capital angolana."},
  {q:"Qual é a cidade de origem do Sagrada Esperança?",a:["Benguela","Lubango","Dundo","Huambo"],c:2,d:"DIFÍCIL",h:"A cidade fica na província da Lunda-Norte."}
 ],
 news:[
  {q:"Que entidade organiza a principal competição de clubes da Europa, a Liga dos Campeões?",a:["FIFA","CAF","UEFA","CONMEBOL"],c:2,d:"FÁCIL",h:"É a confederação que gere o futebol europeu."},
  {q:"O mercado de transferências no futebol serve principalmente para…",a:["Registar mudanças de clube dos jogadores","Escolher os árbitros","Definir as regras do jogo","Sortear os campeonatos mundiais"],c:0,d:"FÁCIL",h:"Pensa no processo oficial de contratação e inscrição de atletas."},
  {q:"Quantos jogadores de cada equipa estão em campo no início de uma partida oficial de futebol?",a:["9","10","11","12"],c:2,d:"FÁCIL",h:"O guarda-redes faz parte deste total."},
  {q:"Qual tecnologia ajuda os árbitros a rever lances importantes em vídeo?",a:["GPS","VAR","LED","FIFA Connect"],c:1,d:"MÉDIO",h:"A sigla vem de Video Assistant Referee."},
  {q:"Qual é a duração regulamentar de um jogo de futebol sénior, sem contar compensação e prolongamento?",a:["80 minutos","90 minutos","100 minutos","120 minutos"],c:1,d:"FÁCIL",h:"São duas partes de igual duração."}
 ]
};
const labels={world:"FUTEBOL MUNDIAL",africa:"FUTEBOL AFRICANO",angola:"FUTEBOL ANGOLANO",news:"ACTUALIDADE"};
let category="world",questions=[],index=0,score=0,hits=0,time=20,tick=null,locked=false,lastCategory="world";
const $=id=>document.getElementById(id);
function show(id){document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));$(id).classList.add("active");window.scrollTo({top:0,behavior:"smooth"});}
document.querySelectorAll(".category-card").forEach(card=>card.addEventListener("click",()=>{document.querySelectorAll(".category-card").forEach(c=>c.classList.remove("selected"));card.classList.add("selected");category=card.dataset.category;}));
$("startBtn").onclick=()=>startGame();
$("multiplayerBtn").onclick=()=>show("rooms");
$("backHome").onclick=()=>show("home");
$("exitGame").onclick=()=>{clearInterval(tick);show("home");};
function startGame(){lastCategory=category;questions=[...bank[category]].sort(()=>Math.random()-.5).slice(0,5);index=0;score=0;hits=0;$("gameCategory").textContent=labels[category];$("headerMode").textContent="MODO INDIVIDUAL";show("game");renderQuestion();}
function renderQuestion(){locked=false;clearInterval(tick);time=20;const q=questions[index];$("questionText").textContent=q.q;$("difficulty").textContent="NÍVEL "+q.d;$("roundLabel").textContent="PERGUNTA "+String(index+1).padStart(2,"0")+" / 05";$("progressBar").style.width=(index/questions.length*100)+"%";$("timer").textContent=time;$("score").textContent=String(score).padStart(4,"0");$("hits").innerHTML=hits+' <i>/ 5</i>';$("questionPoints").textContent="+100 PONTOS";$("answers").innerHTML="";q.a.forEach((answer,i)=>{const b=document.createElement("button");b.className="answer";b.innerHTML='<span class="letter">'+String.fromCharCode(65+i)+'</span><span></span>';b.querySelector("span:last-child").textContent=answer;b.onclick=()=>choose(i,b);$("answers").appendChild(b);});tick=setInterval(()=>{time--;$("timer").textContent=time;if(time<=0)choose(-1,null);},1000);}
function choose(choice,button){if(locked)return;locked=true;clearInterval(tick);const q=questions[index];[...$("answers").children].forEach((b,i)=>{b.disabled=true;if(i===q.c)b.classList.add("correct");if(i===choice&&choice!==q.c)b.classList.add("wrong");});if(choice===q.c){hits++;score+=Math.max(25,time*5);$("questionPoints").textContent="RESPOSTA CERTA · +"+Math.max(25,time*5);}else{$("questionPoints").textContent=choice===-1?"TEMPO ESGOTADO":"RESPOSTA INCORRECTA";}setTimeout(()=>{index++;if(index<questions.length)renderQuestion();else finish();},1250);}
function finish(){clearInterval(tick);$("progressBar").style.width="100%";$("finalScore").textContent=String(score).padStart(4,"0");$("finalHits").textContent=hits+"/5";$("finalRate").textContent=Math.round(hits/5*100)+"%";$("resultTitle").textContent=hits===5?"JOGO PERFEITO!":hits>=3?"BOM JOGO!":"CONTINUA A TREINAR";$("resultMessage").textContent=hits>=4?"Grande conhecimento de futebol. Estás em forma!":"Cada desafio é uma oportunidade para aprender mais futebol.";show("result");}
$("playAgain").onclick=()=>{category=lastCategory;startGame();};$("homeBtn").onclick=()=>show("home");
$("createRoom").onclick=()=>{$("createdRoom").classList.remove("hidden");$("createdRoom").textContent="SALA LOCAL · "+Math.random().toString(36).slice(2,8).toUpperCase();$("roomNotice").textContent="";};
$("joinRoom").onclick=()=>{const code=$("roomInput").value.trim().toUpperCase();$("roomNotice").textContent=code.length===6?"A sala online ainda não está ligada ao servidor. A entrada será activada na próxima etapa.":"Introduz um código de 6 caracteres.";};
$("roomInput").addEventListener("input",e=>e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,""));
