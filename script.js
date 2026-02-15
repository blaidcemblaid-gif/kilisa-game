// ================== VARIÁVEIS GLOBAIS ==================
let jogador = '';
let nivelAtual = 0;
let perguntaAtual = 0;
let vidas = 3;
let tempo = 30;
let cronometroInterval;

const niveis = [
  {nome:"Informática", perguntas:[]},
  {nome:"Culinária", perguntas:[]},
  {nome:"Inglês", perguntas:[]},
  {nome:"Eletricidade Instaladora", perguntas:[]},
  {nome:"Corte e Costura", perguntas:[]}
];

// ================== PERGUNTAS NÍVEL 1 – INFORMÁTICA ==================
niveis[0].perguntas = [
  {pergunta:"O que é hardware em um computador?", opcoes:["Programas que rodam no PC","Conjunto físico de componentes do computador","Sistema operacional","Aplicativos da internet","Dispositivos móveis"], correta:1},
  {pergunta:"Qual é a função do sistema operacional?", opcoes:["Gerenciar recursos do computador e executar programas","Conectar o computador à internet","Criar aplicativos","Proteger contra vírus apenas","Armazenar documentos"], correta:0},
  {pergunta:"O que significa RAM?", opcoes:["Read Access Memory","Random Access Memory","Rapid Application Module","Run All Modules","Remote Access Memory"], correta:1},
  {pergunta:"Qual software é usado para processar textos?", opcoes:["Microsoft Word","Excel","PowerPoint","Photoshop","Access"], correta:0},
  {pergunta:"Qual é a função do antivírus?", opcoes:["Proteger o computador contra programas maliciosos","Gerenciar planilhas","Editar imagens","Criar apresentações","Acelerar a internet"], correta:0},
  {pergunta:"Qual o atalho para copiar?", opcoes:["Ctrl + V","Ctrl + X","Ctrl + C","Ctrl + P","Alt + C"], correta:2},
  {pergunta:"Função de um navegador?", opcoes:["Exibir páginas da internet","Criar planilhas","Gerenciar arquivos do sistema","Proteger a rede","Editar imagens"], correta:0},
  {pergunta:"O que significa URL?", opcoes:["User Resource Link","Universal Resource Locator","Uniform Runtime Library","Unified Registration Login","User Runtime Link"], correta:1},
  {pergunta:"Função do Excel?", opcoes:["Criar apresentações","Processar textos","Gerenciar planilhas e dados","Editar fotos","Navegar na internet"], correta:2},
  {pergunta:"O que é um IP?", opcoes:["Endereço físico do computador","Endereço lógico para identificação na rede","Tipo de antivírus","Programa de instalação","Protocolo de impressão"], correta:1},
  {pergunta:"O que é software?", opcoes:["Componentes físicos do computador","Programas e aplicativos que executam funções no PC","Rede de internet","Placa de vídeo","Dispositivo de armazenamento"], correta:1},
  {pergunta:"Função do backup?", opcoes:["Proteger dados criando cópias de segurança","Acelerar o computador","Conectar à internet","Criar vírus","Editar fotos"], correta:0},
  {pergunta:"Função do PowerPoint?", opcoes:["Criar apresentações e slides","Editar textos complexos","Gerenciar planilhas","Desenvolver programas","Navegar na web"], correta:0},
  {pergunta:"O que é firewall?", opcoes:["Software que protege a rede de acessos não autorizados","Placa de vídeo","Processador do computador","Programa de edição de imagens","Dispositivo de armazenamento"], correta:0},
  {pergunta:"Extensão padrão de documentos Word?", opcoes:[".txt",".xlsx",".pptx",".docx",".pdf"], correta:3}
];

// ================== PERGUNTAS NÍVEL 2 – CULINÁRIA ==================
niveis[1].perguntas = [
  {pergunta:"Qual é a temperatura ideal para assar pão?", opcoes:["150°C","180°C","200°C","220°C","250°C"], correta:2},
  {pergunta:"O que é mise en place?", opcoes:["Preparação prévia de ingredientes","Um tipo de sobremesa","Um corte de carne","Um molho francês","Um utensílio"], correta:0},
  {pergunta:"Farinha de trigo integral possui mais:", opcoes:["Carboidratos","Proteínas","Fibras","Gorduras","Água"], correta:2},
  {pergunta:"Qual é a função do fermento biológico?", opcoes:["Dar sabor","Fermentar massas","Cozinhar","Corar a massa","Aumentar proteínas"], correta:1},
  {pergunta:"O que é al dente?", opcoes:["Massa mal cozida","Massa cozida no ponto firme","Massa queimada","Massa líquida","Massa crua"], correta:1},
  {pergunta:"Qual tempero é base de molhos clássicos?", opcoes:["Alho","Sal","Cebola","Manteiga","Tomate"], correta:0},
  {pergunta:"Qual método cozinha alimentos em vapor?", opcoes:["Grelhar","Assar","Cozinhar","Escaldar","Saltear"], correta:3},
  {pergunta:"O que é julienne?", opcoes:["Corte fino em tiras","Molho francês","Tipo de pão","Sobremesa","Fruta"], correta:0},
  {pergunta:"O que é flambagem?", opcoes:["Adicionar fogo direto a uma preparação","Cortar em cubos","Ferver em água","Grelhar","Assar"], correta:0},
  {pergunta:"O que significa brasear?", opcoes:["Cozinhar lentamente com líquido","Fritar em óleo","Assar no forno","Grelhar","Fermentar"], correta:0},
  {pergunta:"Qual é a diferença entre sopa e creme?", opcoes:["Textura","Temperatura","Ingredientes","Cor","Apresentação"], correta:0},
  {pergunta:"Qual é a função do sal em preparações?", opcoes:["Realçar sabor","Cozinhar","Corar alimentos","Fermentar","Doce"], correta:0},
  {pergunta:"Temperatura de fritura ideal?", opcoes:["150°C","170°C","180°C","190°C","200°C"], correta:3},
  {pergunta:"Qual é o ponto de caramelo?", opcoes:["110°C","120°C","140°C","160°C","180°C"], correta:3},
  {pergunta:"Qual corte é utilizado para julienne de legumes?", opcoes:["Quadrado","Redondo","Tiras finas","Círculo","Diagonal"], correta:2}
];

// ================== PERGUNTAS NÍVEL 3 – INGLÊS ==================
niveis[2].perguntas = [
  {pergunta:"Qual é a tradução de 'Apple'?", opcoes:["Pera","Maçã","Banana","Uva","Melancia"], correta:1},
  {pergunta:"Qual tempo verbal é usado para ações futuras?", opcoes:["Present Simple","Past Simple","Future Simple","Present Continuous","Past Continuous"], correta:2},
  {pergunta:"Qual é o plural de 'Child'?", opcoes:["Childs","Childes","Children","Child","Childer"], correta:2},
  {pergunta:"'He is reading' está no tempo:", opcoes:["Present Simple","Past Simple","Present Continuous","Future Simple","Past Continuous"], correta:2},
  {pergunta:"Qual é a forma correta do comparativo de 'good'?", opcoes:["gooder","better","best","more good","most good"], correta:1},
  {pergunta:"Qual é o significado de 'Library'?", opcoes:["Biblioteca","Livro","Escola","Sala","Estante"], correta:0},
  {pergunta:"Qual a forma correta do passado de 'Go'?", opcoes:["Go","Went","Gone","Going","Goed"], correta:1},
  {pergunta:"Qual frase está correta?", opcoes:["I has a book","I have a book","I having a book","I haved a book","I am have a book"], correta:1},
  {pergunta:"Traduza 'I like swimming'", opcoes:["Eu gosto de nadar","Eu gosto de correr","Eu gosto de ler","Eu gosto de dormir","Eu gosto de cantar"], correta:0},
  {pergunta:"Qual é o artigo indefinido antes de palavra começando com vogal?", opcoes:["A","An","The","No","Some"], correta:1},
  {pergunta:"'They are playing football' indica:", opcoes:["Ação passada","Ação presente habitual","Ação presente contínua","Ação futura","Ação concluída"], correta:2},
  {pergunta:"Plural de 'Mouse'?", opcoes:["Mouses","Mice","Mouse","Mices","Mous"], correta:1},
  {pergunta:"Significado de 'Excited'?", opcoes:["Triste","Animado","Cansado","Doente","Confuso"], correta:1},
  {pergunta:"'I have eaten' indica:", opcoes:["Presente","Passado simples","Presente perfeito","Futuro","Condicional"], correta:2},
  {pergunta:"Qual é a forma correta de 'She ... a car'?", opcoes:["has","have","had","haves","is"], correta:0}
];

// ================== PERGUNTAS NÍVEL 4 – ELETRICIDADE INSTALADORA ==================
niveis[3].perguntas = [
  {pergunta:"Qual é a unidade de corrente elétrica?", opcoes:["Volt","Ampere","Ohm","Watt","Joule"], correta:1},
  {pergunta:"O que é um circuito em paralelo?", opcoes:["Circuito com componentes ligados em sequência","Circuito com caminhos independentes para corrente","Circuito aberto","Circuito curto","Circuito sem energia"], correta:1},
  {pergunta:"Fusível protege contra?", opcoes:["Sobretensão","Sobrecorrente","Baixa tensão","Condução elétrica","Resistência"], correta:1},
  {pergunta:"Qual é a função do disjuntor?", opcoes:["Proteger o circuito","Medir corrente","Aumentar tensão","Gerar energia","Armazenar eletricidade"], correta:0},
  {pergunta:"O que é resistência elétrica?", opcoes:["Facilidade de corrente","Dificuldade ao fluxo de corrente","Quantidade de energia","Tensão aplicada","Potência dissipada"], correta:1},
  {pergunta:"Unidade de tensão elétrica?", opcoes:["Ampere","Volt","Ohm","Watt","Henry"], correta:1},
  {pergunta:"Condutor elétrico comum?", opcoes:["Cobre","Madeira","Plástico","Borracha","Vidro"], correta:0},
  {pergunta:"Isolante elétrico?", opcoes:["Cobre","Alumínio","Plástico","Ferro","Aço"], correta:2},
  {pergunta:"Lei de Ohm?", opcoes:["V=I*R","P=V*I","I=V*R","R=V/I²","V=I²*R"], correta:0},
  {pergunta:"Potência elétrica?", opcoes:["P=V/I","P=V*I","P=R*I²","P=V²/I","P=V+I"], correta:1},
  {pergunta:"Qual é a frequência da rede elétrica em Moçambique?", opcoes:["50Hz","60Hz","100Hz","120Hz","220Hz"], correta:0},
  {pergunta:"Transformador converte?", opcoes:["Corrente em tensão","Tensão em corrente","Corrente alternada em contínua","Energia mecânica em elétrica","Resistência em potência"], correta:0},
  {pergunta:"Aterramento serve para?", opcoes:["Segurança elétrica","Produção de energia","Medir tensão","Conectar lâmpadas","Resistência"], correta:0},
  {pergunta:"Dispositivo que mede corrente?", opcoes:["Multímetro","Fusível","Disjuntor","Transformador","Resistor"], correta:0},
  {pergunta:"O que é curto-circuito?", opcoes:["Ligação incorreta que permite passagem excessiva de corrente","Circuito correto","Circuito aberto","Circuito de proteção","Circuito com baixa corrente"], correta:0}
];

// ================== PERGUNTAS NÍVEL 5 – CORTE E COSTURA ==================
niveis[4].perguntas = [
  {pergunta:"Qual é a função da agulha?", opcoes:["Cortar tecido","Unir tecidos","Medir tecido","Dobrar tecido","Alfinetar"], correta:1},
  {pergunta:"Ponto reto é usado para?", opcoes:["Costura básica","Decoração","Dobrar tecido","Cortar tecido","Alfinetar"], correta:0},
  {pergunta:"Que material serve para reforço de costura?", opcoes:["Linhas grossas","Fita métrica","Tesoura","Alfinetes","Molde"], correta:0},
  {pergunta:"O que é tecido tricoline?", opcoes:["Algodão fino","Lã grossa","Seda","Poliéster","Viscose"], correta:0},
  {pergunta:"Qual é a função do molde?", opcoes:["Guiar corte do tecido","Alfinetar","Medir tensão","Dobrar tecido","Costurar"], correta:0},
  {pergunta:"Ponto ziguezague serve para?", opcoes:["Acabamento de bordas","Costura reta","Cortar tecido","Dobrar tecido","Alfinetar"], correta:0},
  {pergunta:"Tesoura de alfaiate é usada para?", opcoes:["Cortar tecido","Cortar papel","Dobrar tecido","Alfinetar","Costurar"], correta:0},
  {pergunta:"Fita métrica é usada para?", opcoes:["Medir t","Medir tecido","Cortar tecido","Dobrar tecido","Costurar"], correta:1},
  {pergunta:"Qual é o sentido da costura?", opcoes:["Direção do ponto","Largura do tecido","Altura do molde","Dobrar tecido","Alfinetar"], correta:0},
  {pergunta:"O que é entretela?", opcoes:["Reforço interno do tecido","Molde","Linha","Tesoura","Agulha"], correta:0},
  {pergunta:"Que ponto é decorativo?", opcoes:["Ponto ","Ponto reto","Ponto ziguezague","Ponto invisível","Ponto caseado"], correta:4},
  {pergunta:"Como finalizar costura à mão?", opcoes:["Nós finais","Dobrar tecido","Cortar tecido","Passar ferro","Alfinetar"], correta:0},
  {pergunta:"Linha de poliéster é usada para?", opcoes:["Costura resistente","Costura fraca","Decoração","Dobrar tecido","Molde"], correta:0},
  {pergunta:"O que é bainha?", opcoes:["Acabamento da borda do tecido","Molde","Agulha","Linha","Tesoura"], correta:0},
  {pergunta:"Tesoura pequena é usada para?", opcoes:["Cortar detalhes","Cortar tecido grosso","Dobrar tecido","Alfinetar","Costurar"], correta:0}
];

// ================== FUNCIONALIDADES DO QUIZ ==================

document.getElementById('toggleCursos').onclick = function(){
  const lista = document.getElementById('listaCursos');
  lista.style.display = lista.style.display==='none'?'block':'none';
}

document.getElementById('btnAcessar').onclick = function(){
  document.getElementById('capa').classList.add('hidden');
  document.getElementById('nome-jogador').classList.remove('hidden');
}

document.getElementById('btnIniciar').onclick = function(){
  const nomeInput = document.getElementById('nome').value.trim();
  if(nomeInput===''){alert('Digite seu nome!'); return;}
  jogador = nomeInput;
  document.getElementById('nome-jogador').classList.add('hidden');
  document.getElementById('jogo').classList.remove('hidden');
  nivelAtual = 0;
  perguntaAtual = 0;
  vidas = 3;
  tempo = 30;
  mostrarPergunta();
}

function mostrarPergunta(){
  clearInterval(cronometroInterval);
  if(nivelAtual>=niveis.length){fimDoJogo(); return;}
  const nivel = niveis[nivelAtual];
  const perguntaObj = nivel.perguntas[perguntaAtual];
  document.getElementById('nivel-titulo').innerText = `Nível ${nivelAtual+1} - ${nivel.nome}`;
  document.getElementById('pergunta-box').innerText = perguntaObj.pergunta;
  const opcoesDiv = document.querySelector('.opcoes');
  opcoesDiv.innerHTML = '';
  perguntaObj.opcoes.forEach((op, idx)=>{
    const btn = document.createElement('button');
    btn.innerText = op;
    btn.onclick = ()=>verificarResposta(idx);
    opcoesDiv.appendChild(btn);
  });
  document.getElementById('vidas').innerText = `Vidas: ${vidas}`;
  tempo=30;
  document.getElementById('cronometro').innerText = `Tempo: ${tempo}s`;
  cronometroInterval = setInterval(()=>{
    tempo--;
    document.getElementById('cronometro').innerText = `Tempo: ${tempo}s`;
    if(tempo<=0){
      clearInterval(cronometroInterval);
      vidas--;
      if(vidas<=0){resetJogo(); return;}
      alert('Tempo esgotado! Vida perdida.');
      proximaPergunta();
    }
  },1000);
}

function verificarResposta(idx){
  clearInterval(cronometroInterval);
  const perguntaObj = niveis[nivelAtual].perguntas[perguntaAtual];
  if(idx===perguntaObj.correta){
    document.getElementById('mensagem').innerText = "Resposta correta! 👏";
  } else {
    document.getElementById('mensagem').innerText = "Resposta incorreta! 😢";
    vidas--;
    if(vidas<=0){resetJogo(); return;}
  }
  setTimeout(proximaPergunta, 1000);
}

function proximaPergunta(){
  perguntaAtual++;
  if(perguntaAtual===10){
    alert('Calma aí, génio! Você está a arrasar no Quiz da Kilisa! Continue assim que o desconto já está a piscar' );
  }
  if(perguntaAtual>=15){
    nivelAtual++;
    perguntaAtual=0;
  }
  mostrarPergunta();
}

function resetJogo(){
  alert('Sinto muito, Você perdeu todas as vidas! Recomeçando do Nível 1.');
  nivelAtual=0;
  perguntaAtual=0;
  vidas=3;
  mostrarPergunta();
}

function fimDoJogo(){
 alert(`Parabéns ${jogador}! Você completou todos os níveis. Aproveite o desconto de 30% na inscrição!`);
const url = `https://wa.me/258865917470?text=Parabéns%20${encodeURIComponent(jogador)}%21%20Você%20concluiu%20o%20Quiz%20Kilisa%20e%20ganhou%2030%25%20de%20desconto%20na%20inscrição.`;

window.open(url, '_blank');
location.reload();

}

