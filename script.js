/* dados de times e app */
const dadosCopa = {
  "D": {
    "Estados Unidos": {
      treinador:"Mauricio Pochettino",
      jogadores:[
        {nome:"Christian Pulisic",posicao:"Atacante",partidas:142,principal:45,secundario:28},
        {nome:"Weston McKennie",posicao:"Meio-Campo",partidas:168,principal:22,secundario:19},
        {nome:"Matt Turner",posicao:"Goleiro",partidas:95,principal:42,secundario:31},
        {nome:"Folarin Balogun",posicao:"Atacante",partidas:84,principal:31,secundario:11},
        {nome:"Timothy Weah",posicao:"Meio-Campo",partidas:110,principal:18,secundario:14},
        {nome:"Tyler Adams",posicao:"Zagueiro",partidas:125,principal:"3.2",secundario:2},
        {nome:"Antonee Robinson",posicao:"Zagueiro",partidas:154,principal:"4.1",secundario:4},
        {nome:"Chris Richards",posicao:"Zagueiro",partidas:92,principal:"2.8",secundario:1}
      ]
    },
    "Paraguai": {
      treinador:"Gustavo Alfaro",
      jogadores:[
        {nome:"Miguel Almirón",posicao:"Meia-Atacante",partidas:210,principal:38,secundario:41},
        {nome:"Julio Enciso",posicao:"Atacante",partidas:65,principal:14,secundario:9},
        {nome:"Gustavo Gómez",posicao:"Zagueiro",partidas:280,principal:"4.5",secundario:18},
        {nome:"Ramón Sosa",posicao:"Atacante",partidas:78,principal:19,secundario:12},
        {nome:"Mathías Villasanti",posicao:"Zagueiro",partidas:145,principal:"3.9",secundario:5},
        {nome:"Omar Alderete",posicao:"Zagueiro",partidas:132,principal:"3.4",secundario:3},
        {nome:"Diego Gómez",posicao:"Meio-Campo",partidas:55,principal:11,secundario:8},
        {nome:"Carlos Coronel",posicao:"Goleiro",partidas:112,principal:38,secundario:42}
      ]
    },
    "Austrália": {
      treinador:"Tony Popovic",
      jogadores:[
        {nome:"Mathew Leckie",posicao:"Atacante",partidas:180,principal:42,secundario:33},
        {nome:"Harry Souttar",posicao:"Zagueiro",partidas:115,principal:"5.2",secundario:6},
        {nome:"Jackson Irvine",posicao:"Meio-Campo",partidas:195,principal:28,secundario:22},
        {nome:"Mitchell Duke",posicao:"Atacante",partidas:134,principal:39,secundario:14},
        {nome:"Craig Goodwin",posicao:"Atacante",partidas:142,principal:31,secundario:29},
        {nome:"Riley McGree",posicao:"Meio-Campo",partidas:88,principal:14,secundario:11},
        {nome:"Kye Rowles",posicao:"Zagueiro",partidas:79,principal:"2.9",secundario:2},
        {nome:"Mathew Ryan",posicao:"Goleiro",partidas:240,principal:4.8,secundario:95}
      ]
    },
    "Turquia": {
      treinador:"Vincenzo Montella",
      jogadores:[
        {nome:"Arda Güler",posicao:"Meia-Atacante",partidas:72,principal:18,secundario:22},
        {nome:"Hakan Çalhanoğlu",posicao:"Meio-Campo",partidas:295,principal:74,secundario:82},
        {nome:"Kenan Yıldız",posicao:"Atacante",partidas:58,principal:12,secundario:8},
        {nome:"Barış Alper Yılmaz",posicao:"Atacante",partidas:94,principal:21,secundario:15},
        {nome:"Kerem Aktürkoğlu",posicao:"Atacante",partidas:141,principal:42,secundario:31},
        {nome:"Orkun Kökçü",posicao:"Meio-Campo",partidas:135,principal:29,secundario:34},
        {nome:"Abdülkerim Bardakcı",posicao:"Zagueiro",partidas:164,principal:"3.6",secundario:12},
        {nome:"Mert Günok",posicao:"Goleiro",partidas:198,principal:3.9,secundario:64}
      ]
    }
  },
  "H": {
    "Espanha": {
      treinador:"Luis de la Fuente",
      jogadores:[
        {nome:"Lamine Yamal",posicao:"Atacante",partidas:85,principal:24,secundario:32},
        {nome:"Pedri",posicao:"Meio-Campo",partidas:152,principal:21,secundario:42},
        {nome:"Nico Williams",posicao:"Atacante",partidas:118,principal:28,secundario:26},
        {nome:"Álvaro Morata",posicao:"Atacante",partidas:340,principal:145,secundario:48},
        {nome:"Dani Olmo",posicao:"Meia-Atacante",partidas:184,principal:44,secundario:51},
        {nome:"Rodri",posicao:"Zagueiro",partidas:290,principal:"4.8",secundario:26},
        {nome:"Dani Carvajal",posicao:"Zagueiro",partidas:380,principal:"3.9",secundario:11},
        {nome:"Unai Simón",posicao:"Goleiro",partidas:195,principal:3.2,secundario:82}
      ]
    },
    "Cabo Verde": {
      treinador:"Bubista",
      jogadores:[
        {nome:"Ryan Mendes",posicao:"Atacante",partidas:165,principal:41,secundario:22},
        {nome:"Bebé",posicao:"Atacante",partidas:192,principal:38,secundario:19},
        {nome:"Garry Rodrigues",posicao:"Atacante",partidas:174,principal:39,secundario:27},
        {nome:"Jovane Cabral",posicao:"Atacante",partidas:98,principal:21,secundario:14},
        {nome:"Kenny Rocha",posicao:"Meio-Campo",partidas:84,principal:12,secundario:18},
        {nome:"Patrick Andrade",posicao:"Zagueiro",partidas:92,principal:"2.7",secundario:4},
        {nome:"Logan Costa",posicao:"Zagueiro",partidas:74,principal:"4.1",secundario:2},
        {nome:"Vozinha",posicao:"Goleiro",partidas:150,principal:4.1,secundario:48}
      ]
    },
    "Arábia Saudita": {
      treinador:"Hervé Renard",
      jogadores:[
        {nome:"Salem Al-Dawsari",posicao:"Meia-Atacante",partidas:240,principal:71,secundario:58},
        {nome:"Firas Al-Buraikan",posicao:"Atacante",partidas:112,principal:44,secundario:16},
        {nome:"Saud Abdulhamid",posicao:"Zagueiro",partidas:134,principal:"3.8",secundario:6},
        {nome:"Saleh Al-Shehri",posicao:"Atacante",partidas:121,principal:48,secundario:11},
        {nome:"Abdulrahman Ghareeb",posicao:"Atacante",partidas:98,principal:22,secundario:24},
        {nome:"Mohamed Kanno",posicao:"Zagueiro",partidas:162,principal:"2.9",secundario:14},
        {nome:"Ali Al-Bulayhi",posicao:"Zagueiro",partidas:185,principal:"4.3",secundario:8},
        {nome:"Mohammed Al-Owais",posicao:"Goleiro",partidas:94,principal:4.5,secundario:32}
      ]
    },
    "Uruguai": {
      treinador:"Marcelo Bielsa",
      jogadores:[
        {nome:"Federico Valverde",posicao:"Meio-Campo",partidas:260,principal:32,secundario:39},
        {nome:"Darwin Núñez",posicao:"Atacante",partidas:145,principal:68,secundario:24},
        {nome:"Ronald Araújo",posicao:"Zagueiro",partidas:132,principal:"4.2",secundario:8},
        {nome:"Facundo Pellistri",posicao:"Atacante",partidas:92,principal:14,secundario:21},
        {nome:"Nicolás de la Cruz",posicao:"Meio-Campo",partidas:184,principal:36,secundario:44},
        {nome:"Manuel Ugarte",posicao:"Zagueiro",partidas:124,principal:"5.1",secundario:2},
        {nome:"José María Giménez",posicao:"Zagueiro",partidas:245,principal:"3.8",secundario:12},
        {nome:"Sergio Rochet",posicao:"Goleiro",partidas:168,principal:3.4,secundario:61}
      ]
    }
  },
  "J": {
    "Argentina": {
      treinador:"Lionel Scaloni",
      jogadores:[
        {nome:"Lionel Messi",posicao:"Atacante",partidas:850,principal:720,secundario:350},
        {nome:"Julián Álvarez",posicao:"Atacante",partidas:190,principal:78,secundario:34},
        {nome:"Emiliano Martínez",posicao:"Goleiro",partidas:210,principal:3.8,secundario:88},
        {nome:"Lautaro Martínez",posicao:"Atacante",partidas:245,principal:112,secundario:29},
        {nome:"Alexis Mac Allister",posicao:"Meio-Campo",partidas:184,principal:31,secundario:36},
        {nome:"Rodrigo de Paul",posicao:"Zagueiro",partidas:260,principal:"4.3",secundario:14},
        {nome:"Cristian Romero",posicao:"Zagueiro",partidas:165,principal:"5.4",secundario:8},
        {nome:"Nicolás Otamendi",posicao:"Zagueiro",partidas:420,principal:"3.7",secundario:24}
      ]
    },
    "Argélia": {
      treinador:"Vladimir Petković",
      jogadores:[
        {nome:"Riyad Mahrez",posicao:"Atacante",partidas:390,principal:122,secundario:114},
        {nome:"Said Benrahma",posicao:"Atacante",partidas:184,principal:41,secundario:38},
        {nome:"Aïssa Mandi",posicao:"Zagueiro",partidas:295,principal:"3.9",secundario:11},
        {nome:"Amine Gouiri",posicao:"Atacante",partidas:110,principal:34,secundario:19},
        {nome:"Ismaël Bennacer",posicao:"Zagueiro",partidas:162,principal:"4.6",secundario:6},
        {nome:"Houssem Aouar",posicao:"Meio-Campo",partidas:174,principal:29,secundario:31},
        {nome:"Rayan Aït-Nouri",posicao:"Zagueiro",partidas:115,principal:"4.1",secundario:7},
        {nome:"Anthony Mandrea",posicao:"Goleiro",partidas:84,principal:4.2,secundario:21}
      ]
    },
    "Áustria": {
      treinador:"Ralf Rangnick",
      jogadores:[
        {nome:"Marcel Sabitzer",posicao:"Meio-Campo",partidas:280,principal:62,secundario:54},
        {nome:"Marko Arnautović",posicao:"Atacante",partidas:320,principal:98,secundario:42},
        {nome:"Konrad Laimer",posicao:"Zagueiro",partidas:194,principal:"4.8",secundario:11},
        {nome:"Michael Gregoritsch",posicao:"Atacante",partidas:165,principal:48,secundario:18},
        {nome:"Christoph Baumgartner",posicao:"Meio-Campo",partidas:124,principal:31,secundario:28},
        {nome:"Nicolas Seiwald",posicao:"Zagueiro",partidas:82,principal:"3.9",secundario:1},
        {nome:"Stefan Posch",posicao:"Zagueiro",partidas:141,principal:"3.5",secundario:5},
        {nome:"Alexander Schlager",posicao:"Goleiro",partidas:95,principal:3.4,secundario:29}
      ]
    },
    "Jordânia": {
      treinador:"Jamal Sellami",
      jogadores:[
        {nome:"Mousa Al-Tamari",posicao:"Atacante",partidas:115,principal:38,secundario:21},
        {nome:"Yazan Al-Naimat",posicao:"Atacante",partidas:82,principal:29,secundario:16},
        {nome:"Yazeed Abulaila",posicao:"Goleiro",partidas:104,principal:4.6,secundario:35},
        {nome:"Ali Olwan",posicao:"Atacante",partidas:74,principal:18,secundario:11},
        {nome:"Mahmoud Al-Mardi",posicao:"Meio-Campo",partidas:92,principal:22,secundario:19},
        {nome:"Nizar Al-Rashdan",posicao:"Zagueiro",partidas:68,principal:"2.8",secundario:3},
        {nome:"Yazan Al-Arab",posicao:"Zagueiro",partidas:112,principal:"4.2",secundario:5},
        {nome:"Salem Al-Ajalin",posicao:"Zagueiro",partidas:121,principal:"3.1",secundario:2}
      ]
    }
  }
};

const estadios = [
  {nome:"MetLife Stadium",cidade:"New York / NJ",cap:"82.500",pais:"🇺🇸"},
  {nome:"AT&T Stadium",cidade:"Dallas, TX",cap:"80.000",pais:"🇺🇸"},
  {nome:"SoFi Stadium",cidade:"Los Angeles, CA",cap:"70.240",pais:"🇺🇸"},
  {nome:"Estádio Azteca",cidade:"Cidade do México",cap:"87.600",pais:"🇲🇽"},
  {nome:"Levi's Stadium",cidade:"San Francisco, CA",cap:"68.500",pais:"🇺🇸"},
  {nome:"Mercedes-Benz Stadium",cidade:"Atlanta, GA",cap:"71.000",pais:"🇺🇸"},
  {nome:"BC Place",cidade:"Vancouver, Canadá",cap:"54.500",pais:"🇨🇦"},
  {nome:"Estadio Akron",cidade:"Guadalajara, MX",cap:"49.850",pais:"🇲🇽"},
  {nome:"BMO Field",cidade:"Toronto, Canadá",cap:"45.736",pais:"🇨🇦"},
  {nome:"NRG Stadium",cidade:"Houston, TX",cap:"72.220",pais:"🇺🇸"},
  {nome:"Hard Rock Stadium",cidade:"Miami, FL",cap:"65.326",pais:"🇺🇸"},
  {nome:"Estadio BBVA",cidade:"Monterrey, MX",cap:"53.500",pais:"🇲🇽"},
  {nome:"Arrowhead Stadium",cidade:"Kansas City, MO",cap:"76.416",pais:"🇺🇸"},
  {nome:"Lumen Field",cidade:"Seattle, WA",cap:"72.000",pais:"🇺🇸"},
  {nome:"Lincoln Financial Field",cidade:"Philadelphia, PA",cap:"69.796",pais:"🇺🇸"},
  {nome:"Gillette Stadium",cidade:"Boston, MA",cap:"65.878",pais:"🇺🇸"}
];

const copasHistorico = [
  {ano:2022,sede:"Qatar",campeao:"🇦🇷 Argentina",vice:"🇫🇷 França",artilheiro:"Mbappé (8 gols)"},
  {ano:2018,sede:"Rússia",campeao:"🇫🇷 França",vice:"🇭🇷 Croácia",artilheiro:"Harry Kane (6 gols)"},
  {ano:2014,sede:"Brasil",campeao:"🇩🇪 Alemanha",vice:"🇦🇷 Argentina",artilheiro:"James Rodríguez (6 gols)"},
  {ano:2010,sede:"África do Sul",campeao:"🇪🇸 Espanha",vice:"🇳🇱 Holanda",artilheiro:"Thomas Müller (5 gols)"},
  {ano:2006,sede:"Alemanha",campeao:"🇮🇹 Itália",vice:"🇫🇷 França",artilheiro:"Miroslav Klose (5 gols)"},
  {ano:2002,sede:"Japão / Coreia do Sul",campeao:"🇧🇷 Brasil",vice:"🇩🇪 Alemanha",artilheiro:"Ronaldo (8 gols)"},
  {ano:1998,sede:"França",campeao:"🇫🇷 França",vice:"🇧🇷 Brasil",artilheiro:"Davor Šuker (6 gols)"},
  {ano:1994,sede:"EUA",campeao:"🇧🇷 Brasil",vice:"🇮🇹 Itália",artilheiro:"Oleg Salenko / Hristo Stoichkov (6 gols)"},
  {ano:1990,sede:"Itália",campeao:"🇩🇪 Alemanha",vice:"🇦🇷 Argentina",artilheiro:"Salvatore Schillaci (6 gols)"},
  {ano:1986,sede:"México",campeao:"🇦🇷 Argentina",vice:"🇩🇪 Alemanha",artilheiro:"Gary Lineker (6 gols)"},
  {ano:1982,sede:"Espanha",campeao:"🇮🇹 Itália",vice:"🇩🇪 Alemanha",artilheiro:"Paolo Rossi (6 gols)"},
  {ano:1978,sede:"Argentina",campeao:"🇦🇷 Argentina",vice:"🇳🇱 Holanda",artilheiro:"Mario Kempes (6 gols)"},
  {ano:1974,sede:"Alemanha",campeao:"🇩🇪 Alemanha",vice:"🇳🇱 Holanda",artilheiro:"Grzegorz Lato (7 gols)"},
  {ano:1970,sede:"México",campeao:"🇧🇷 Brasil",vice:"🇮🇹 Itália",artilheiro:"Gerd Müller (10 gols)"},
  {ano:1966,sede:"Inglaterra",campeao:"🏴 Inglaterra",vice:"🇩🇪 Alemanha",artilheiro:"Eusébio (9 gols)"},
  {ano:1962,sede:"Chile",campeao:"🇧🇷 Brasil",vice:"🇨🇿 Tchecoslováquia",artilheiro:"Florian Albert / Garrincha / Vavá (4 gols)"},
  {ano:1958,sede:"Suécia",campeao:"🇧🇷 Brasil",vice:"🇸🇪 Suécia",artilheiro:"Just Fontaine (13 gols)"},
  {ano:1954,sede:"Suíça",campeao:"🇩🇪 Alemanha",vice:"🇭🇺 Hungria",artilheiro:"Sándor Kocsis (11 gols)"},
  {ano:1950,sede:"Brasil",campeao:"🇺🇾 Uruguai",vice:"🇧🇷 Brasil",artilheiro:"Ademir (9 gols)"},
  {ano:1938,sede:"França",campeao:"🇮🇹 Itália",vice:"🇭🇺 Hungria",artilheiro:"Leônidas (7 gols)"},
  {ano:1934,sede:"Itália",campeao:"🇮🇹 Itália",vice:"🇨🇿 Tchecoslováquia",artilheiro:"Oldřich Nejedlý (5 gols)"},
  {ano:1930,sede:"Uruguai",campeao:"🇺🇾 Uruguai",vice:"🇦🇷 Argentina",artilheiro:"Guillermo Stábile (8 gols)"}
];

const perguntas = [
  {cat:"COPA 2026",texto:"Qual seleção está no Grupo J da Copa 2026?",opcoes:["Espanha","Argentina","Turquia","Arábia Saudita"],resp:1},
  {cat:"COPA 2026",texto:"Quem é o técnico da Espanha na Copa 2026?",opcoes:["Pep Guardiola","Diego Simeone","Luis de la Fuente","Julen Lopetegui"],resp:2},
  {cat:"COPA 2026",texto:"Quantas seleções participam da Copa 2026?",opcoes:["32","40","48","56"],resp:2},
  {cat:"HISTÓRIA",texto:"Quem ganhou a Copa do Mundo de 2022?",opcoes:["França","Brasil","Argentina","Portugal"],resp:2},
  {cat:"HISTÓRIA",texto:"Em qual país foi realizada a primeira Copa do Mundo (1930)?",opcoes:["Brasil","Argentina","Uruguai","Chile"],resp:2},
  {cat:"HISTÓRIA",texto:"Quantas Copas do Mundo o Brasil já venceu?",opcoes:["4","5","6","3"],resp:1},
  {cat:"RECORDES",texto:"Quem é o artilheiro histórico das Copas do Mundo?",opcoes:["Pelé","Ronaldo","Miroslav Klose","Gerd Müller"],resp:2},
  {cat:"COPA 2026",texto:"Qual o maior estádio da Copa 2026 por capacidade?",opcoes:["MetLife Stadium","Estádio Azteca","SoFi Stadium","AT&T Stadium"],resp:1},
  {cat:"HISTÓRIA",texto:"Quem ganhou a Bola de Ouro na Copa 2022?",opcoes:["Mbappé","Modric","Messi","De Bruyne"],resp:2},
  {cat:"COPA 2026",texto:"Quem é o treinador da Argentina na Copa 2026?",opcoes:["Pekerman","Sampaoli","Martino","Lionel Scaloni"],resp:3}
];

let usuarioAtual = localStorage.getItem('usuarioAtualAlbumCopa') || null;
let pendingSection = null;
let figurinhasColetadas = {};

function getUsuariosStorage(){
  return JSON.parse(localStorage.getItem('usuariosAlbumCopa')||'{}');
}

function setUsuariosStorage(usuarios){
  localStorage.setItem('usuariosAlbumCopa', JSON.stringify(usuarios));
}

function setUsuarioAtual(nome){
  usuarioAtual = nome;
  if(nome){
    localStorage.setItem('usuarioAtualAlbumCopa', nome);
  } else {
    localStorage.removeItem('usuarioAtualAlbumCopa');
  }
  carregarFigurinhasUsuario();
  atualizarInterfaceUsuario();
}

function carregarFigurinhasUsuario(){
  if(!usuarioAtual) {
    figurinhasColetadas = {};
    return;
  }
  figurinhasColetadas = JSON.parse(localStorage.getItem(`figurinhasColetadas_${usuarioAtual}`) || '{}');
}

function salvarFigurinhasUsuario(){
  if(usuarioAtual) {
    localStorage.setItem(`figurinhasColetadas_${usuarioAtual}`, JSON.stringify(figurinhasColetadas));
  }
}

function hashSenha(senha){
  return btoa(senha.split('').reverse().join(''));
}

function mostrarLoginModal(modo){
  const modal = document.getElementById('login-modal');
  const titulo = document.getElementById('modal-title');
  const switchText = document.getElementById('auth-switch-text');
  const submit = document.getElementById('auth-submit');
  const error = document.getElementById('auth-error');
  modal.style.display='flex';
  error.textContent='';
  if(modo==='register'){
    titulo.textContent='Registrar conta';
    submit.textContent='Criar conta';
    switchText.innerHTML='Já tem conta? <button class="link-button" onclick="trocarModoAuth(\'login\')">Entrar</button>';
  } else {
    titulo.textContent='Login';
    submit.textContent='Entrar';
    switchText.innerHTML='Não tem conta? <button class="link-button" onclick="trocarModoAuth(\'register\')">Registrar</button>';
  }
  modal.dataset.mode = modo;
}

function fecharLoginModal(){
  document.getElementById('login-modal').style.display='none';
}

function trocarModoAuth(modo){
  mostrarLoginModal(modo);
}

function processarAuth(){
  const modo = document.getElementById('login-modal').dataset.mode || 'login';
  const usuario = document.getElementById('auth-username').value.trim();
  const senha = document.getElementById('auth-password').value.trim();
  const erro = document.getElementById('auth-error');
  erro.textContent='';
  if(!usuario || !senha){
    erro.textContent='Preencha usuário e senha';
    return;
  }
  const usuarios = getUsuariosStorage();
  if(modo==='register'){
    if(usuarios[usuario]){
      erro.textContent='Esse usuário já existe';
      return;
    }
    usuarios[usuario] = hashSenha(senha);
    setUsuariosStorage(usuarios);
    setUsuarioAtual(usuario);
    fecharLoginModal();
    if(pendingSection){ showSec(pendingSection,null); pendingSection=null; }
    return;
  }
  if(!usuarios[usuario] || usuarios[usuario] !== hashSenha(senha)){
    erro.textContent='Usuário ou senha inválidos';
    return;
  }
  setUsuarioAtual(usuario);
  fecharLoginModal();
  if(pendingSection){ showSec(pendingSection,null); pendingSection=null; }
}

function atualizarInterfaceUsuario(){
  const btnLogin = document.querySelector('.btn-login');
  const btnSignup = document.querySelector('.btn-signup');
  if(usuarioAtual){
    btnLogin.textContent = `Olá, ${usuarioAtual}`;
    btnLogin.onclick = null;
    btnSignup.textContent = 'Sair';
    btnSignup.onclick = logoutUser;
  } else {
    btnLogin.textContent = 'Login';
    btnLogin.onclick = ()=>mostrarLoginModal('login');
    btnSignup.textContent = 'SIGN UP';
    btnSignup.onclick = ()=>mostrarLoginModal('register');
  }
}

function logoutUser(){
  setUsuarioAtual(null);
  showSec('home',null);
}

carregarFigurinhasUsuario();
atualizarInterfaceUsuario();

/* ==========================================
   SISTEMA DE ROLETA E RASPADINHA (GAMIFICAÇÃO)
   ========================================== */

function obterListaCompletaDeJogadores() {
  let lista = [];
  for (let letraGrupo in dadosCopa) {
    for (let nomeSelecao in dadosCopa[letraGrupo]) {
      let dadosSelecao = dadosCopa[letraGrupo][nomeSelecao];
      if (dadosSelecao.jogadores) {
        dadosSelecao.jogadores.forEach(jogador => {
          lista.push({
            ...jogador,
            selecao: nomeSelecao,
            grupo: letraGrupo
          });
        });
      }
    }
  }
  return lista;
}

function atualizarContadorSorteio() {
  const todos = obterListaCompletaDeJogadores();
  const total = todos.length;
  const conseguidos = todos.filter(j => figurinhasColetadas[j.nome]).length;
  const txtContador = document.getElementById('status-contador');
  if (txtContador) {
    txtContador.textContent = `Sua Coleção: ${conseguidos} / ${total} Figurinhas`;
  }
}

function iniciarSorteioRoleta() {
  const todosOsJogadores = obterListaCompletaDeJogadores();
  const poolDisponivel = todosOsJogadores.filter(j => !figurinhasColetadas[j.nome]);
  if (poolDisponivel.length === 0) {
    alert("🏆 Incrível! Você completou 100% do seu Álbum Digital!");
    return;
  }
  const btn = document.getElementById('btn-sortear');
  btn.disabled = true;
  let tempoEfeito = 1500;
  let intervaloTroca = 60;
  let cronometro = 0;
  const canvas = document.getElementById('scratch-canvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  document.getElementById('card-wrapper').classList.remove('pronto-para-raspar');
  let loopRoleta = setInterval(() => {
    let jogadorAleatorio = todosOsJogadores[Math.floor(Math.random() * todosOsJogadores.length)];
    document.getElementById('card-nome').textContent = jogadorAleatorio.nome;
    document.getElementById('card-selecao').textContent = jogadorAleatorio.selecao.toUpperCase();
    document.getElementById('card-posicao').textContent = jogadorAleatorio.posicao;
    cronometro += intervaloTroca;
    if (cronometro >= tempoEfeito) {
      clearInterval(loopRoleta);
      const jogadorGanhador = poolDisponivel[Math.floor(Math.random() * poolDisponivel.length)];
      exibirJogadorNoCard(jogadorGanhador);
      figurinhasColetadas[jogadorGanhador.nome] = true;
      salvarFigurinhasUsuario();
      atualizarContadorSorteio();
      gerarCamadaRaspadinha();
      btn.disabled = false;
    }
  }, intervaloTroca);
}

function exibirJogadorNoCard(jogador) {
  document.getElementById('card-nome').textContent = jogador.nome;
  document.getElementById('card-selecao').textContent = `${jogador.grupo} • ${jogador.selecao.toUpperCase()}`;
  document.getElementById('card-posicao').textContent = jogador.posicao;
  document.getElementById('card-partidas').textContent = jogador.partidas;
  document.getElementById('card-principal').textContent = jogador.principal;
}

function gerarCamadaRaspadinha() {
  const canvas = document.getElementById('scratch-canvas');
  const ctx = canvas.getContext('2d');
  const wrapper = document.getElementById('card-wrapper');
  wrapper.classList.add('pronto-para-raspar');
  ctx.globalCompositeOperation = 'source-over';
  let gradiente = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradiente.addColorStop(0, '#ffd700');
  gradiente.addColorStop(0.5, '#ffb703');
  gradiente.addColorStop(1, '#7b2fbe');
  ctx.fillStyle = gradiente;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = 'bold 14px Poppins, sans-serif';
  ctx.fillStyle = '#05050f';
  ctx.textAlign = 'center';
  ctx.fillText('⚽ RASPE AQUI ⚽', canvas.width / 2, canvas.height / 2 - 5);
  ctx.font = '600 10px Poppins, sans-serif';
  ctx.fillText('DESCUBRA SEU CARD', canvas.width / 2, canvas.height / 2 + 15);
  vincularEventosDeRaspagem(canvas, ctx);
}

function vincularEventosDeRaspagem(canvas, ctx) {
  let desenhando = false;
  function raspar(e) {
    if (!desenhando) return;
    const bounds = canvas.getBoundingClientRect();
    const clienteX = e.clientX || (e.touches && e.touches[0].clientX);
    const clienteY = e.clientY || (e.touches && e.touches[0].clientY);
    const x = clienteX - bounds.left;
    const y = clienteY - bounds.top;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
  }
  canvas.onmousedown = () => desenhando = true;
  canvas.onmousemove = raspar;
  window.onmouseup = () => desenhando = false;
  canvas.addEventListener('touchstart', () => desenhando = true);
  canvas.addEventListener('touchmove', raspar);
  window.addEventListener('touchend', () => desenhando = false);
}

document.addEventListener("DOMContentLoaded", () => {
  atualizarContadorSorteio();
});

function showSec(id, btn){
  if((id === 'album' || id === 'sorteio') && !usuarioAtual){
    pendingSection = id;
    mostrarLoginModal('login');
    return;
  }
  document.querySelectorAll('.sec').forEach(s=>s.classList.remove('active'));
  document.getElementById('sec-'+id).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  else {
    const map = {home:0,cities:1,sorteio:2,album:3,quiz:4,hist:5};
    const btns = document.querySelectorAll('.nav-btn');
    if(map[id]!==undefined) btns[map[id]].classList.add('active');
  }
  if(id === 'album') filtrarGrupo('D', document.querySelector('.btn-group'));
  if(id === 'sorteio') atualizarContadorSorteio();
}

function updateCountdown(){
  const alvo = new Date('2026-06-11T12:00:00');
  const agora = new Date();
  const diff = alvo - agora;
  if(diff <= 0){
    document.querySelector('.countdown').innerHTML = '<p style="color:var(--gold);font-family:Rajdhani,sans-serif;font-size:1.5rem;letter-spacing:3px;">🏆 A COPA COMEÇOU!</p>';
    return;
  }
  const d = Math.floor(diff/864e5);
  const h = Math.floor((diff%864e5)/36e5);
  const m = Math.floor((diff%36e5)/6e4);
  const s = Math.floor((diff%6e4)/1e3);
  document.getElementById('cd-d').textContent = String(d).padStart(2,'0');
  document.getElementById('cd-h').textContent = String(h).padStart(2,'0');
  document.getElementById('cd-m').textContent = String(m).padStart(2,'0');
  document.getElementById('cd-s').textContent = String(s).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

function renderEstadios(containerId){
  const el = document.getElementById(containerId);
  if(!el) return;
  el.innerHTML = estadios.map(e=>`
    <div class="stadium-card">
      <div class="sc-flag">${e.pais}</div>
      <div class="sc-cap">${e.cap} cap.</div>
      <div class="sc-name">${e.nome}</div>
      <div class="sc-city">${e.cidade}</div>
      <button class="sc-btn" onclick="showSec('cities',null)">Explorar</button>
    </div>
  `).join('');
}
renderEstadios('stadiums-home');
renderEstadios('stadiums-cities');

function renderHistorico(){
  document.getElementById('copa-grid').innerHTML = copasHistorico.map(c=>`
    <div class="copa-card">
      <div class="copa-year">${c.ano}</div>
      <div class="copa-host">${c.sede}</div>
      <div class="copa-winner"><div class="trophy">🏆</div><div class="winner-name">${c.campeao}</div></div>
      <div class="copa-runner">Vice: ${c.vice}</div>
      <div class="copa-scorer"><strong>Artilheiro:</strong> ${c.artilheiro}</div>
    </div>
  `).join('');
}
renderHistorico();

function gerarCardHTML(jog, time, jaPossui){
  if(!jaPossui) {
    const ini = jog.nome.split(' ').map(n=>n[0]).join('').substring(0,2).toUpperCase();
    return `<div class="card" style="opacity:0.25;filter:grayscale(0.65);">
      <div class="card-inner">
        <div class="card-front">
          <div class="photo-space"><div class="photo-placeholder">🔒</div></div>
          <p class="pname">Bloqueado</p>
          <p class="team-label">Gire a Roleta</p>
        </div>
        <div class="card-back">
          <p class="ppos">Desbloqueie</p>
          <ul class="stats">
            <li style="text-align:center;color:var(--muted);font-size:0.75rem;">Esse craque ainda não foi sorteado.</li>
          </ul>
        </div>
      </div>
    </div>`;
  }
  const ini = jog.nome.split(' ').map(n=>n[0]).join('').substring(0,2).toUpperCase();
  if(jog.posicao==='Atacante'||jog.posicao==='Meio-Campo'||jog.posicao==='Meia-Atacante'){
    rotP='Gols';rotS='Assists';emP='⚽';emS='👟';
  } else if(jog.posicao==='Zagueiro'){
    rotP='Desarmes/J';rotS='Gols';emP='🛡️';emS='⚽';
  } else if(jog.posicao==='Goleiro'){
    rotP='Defesas/J';rotS='Jogos S/ Gol';emP='🧤';emS='🚫';
  }
  return `<div class="card">
    <div class="card-inner">
      <div class="card-front">
        <div class="photo-space"><div class="photo-placeholder">${ini}</div></div>
        <p class="pname">${jog.nome}</p>
        <p class="team-label">${time}</p>
      </div>
      <div class="card-back">
        <p class="ppos">${jog.posicao}</p>
        <ul class="stats">
          <li><strong>Jogos:</strong><div>🏟️ ${jog.partidas}</div></li>
          <li><strong>${rotP}:</strong><div>${emP} ${jog.principal}</div></li>
          <li><strong>${rotS}:</strong><div>${emS} ${jog.secundario}</div></li>
        </ul>
      </div>
    </div>
  </div>`;
}

function renderizarTime(grupo, time){
  const albumContainer = document.getElementById('album-container');
  albumContainer.innerHTML = `<div class="row-4" id="fila-cima"></div><div class="row-5" id="fila-baixo"></div>`;
  const info = dadosCopa[grupo][time];
  const ini = time.substring(0,2).toUpperCase();
  document.getElementById('fila-cima').innerHTML = `<div class="coach-card">
    <div class="card-inner">
      <div class="card-front" style="border-color:var(--gold);">
        <div class="photo-space" style="border-radius:8px;"><div class="photo-placeholder">${ini}</div></div>
        <p class="pname">Comissão Técnica</p>
        <p class="team-label">${time}</p>
      </div>
      <div class="card-back">
        <p class="ppos">Estratégia</p>
        <ul class="stats">
          <li><strong>Técnico:</strong><div style="color:var(--gold);font-weight:700;font-size:0.58rem;text-align:right;max-width:65px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${info.treinador}</div></li>
          <li><strong>Grupo:</strong><div>${grupo}</div></li>
          <li><strong>Atletas:</strong><div>8</div></li>
        </ul>
      </div>
    </div>
  </div>`;
  info.jogadores.forEach((jog,idx)=>{
    const jaPossui = figurinhasColetadas[jog.nome] === true;
    const html = gerarCardHTML(jog, time, jaPossui);
    if(idx<3) document.getElementById('fila-cima').innerHTML += html;
    else document.getElementById('fila-baixo').innerHTML += html;
  });
}

function filtrarGrupo(grupo, btn){
  document.querySelectorAll('.btn-group').forEach(b=>b.classList.remove('sel'));
  if(btn) btn.classList.add('sel');
  const teamSel = document.getElementById('team-selector');
  const times = Object.keys(dadosCopa[grupo]);
  teamSel.innerHTML = times.map((t,i)=>
    `<button class="${i===0?'sel':''}" onclick="selecionarTime('${grupo}','${t}',this)">${t}</button>`
  ).join('');
  renderizarTime(grupo, times[0]);
}

function selecionarTime(grupo, time, btn){
  document.querySelectorAll('#team-selector button').forEach(b=>b.classList.remove('sel'));
  if(btn) btn.classList.add('sel');
  renderizarTime(grupo, time);
}

let qIdx = 0;
let score = 0;
let respondeu = false;

function showQuizScreen(id){
  document.querySelectorAll('.quiz-screen').forEach(s=>s.classList.remove('qactive'));
  document.getElementById(id).classList.add('qactive');
}

function iniciarQuiz(){
  qIdx = 0; score = 0;
  showQuizScreen('qs-question');
  renderPergunta();
}

function renderPergunta(){
  if(qIdx >= perguntas.length){ mostrarResultado(); return; }
  respondeu = false;
  const p = perguntas[qIdx];
  const pct = (qIdx/perguntas.length)*100;
  document.getElementById('q-fill').style.width = pct+'%';
  document.getElementById('q-num').textContent = qIdx+1;
  document.getElementById('q-cat').textContent = p.cat;
  document.getElementById('q-text').textContent = p.texto;
  document.getElementById('q-options').innerHTML = p.opcoes.map((op,i)=>
    `<button class="q-opt" onclick="responder(${i})">${op}</button>`
  ).join('');
}

function responder(idx){
  if(respondeu) return;
  respondeu = true;
  const p = perguntas[qIdx];
  const opts = document.querySelectorAll('.q-opt');
  opts.forEach(o=>o.disabled=true);
  opts[p.resp].classList.add('correct');
  if(idx !== p.resp) opts[idx].classList.add('wrong');
  else score++;
  setTimeout(()=>{ qIdx++; renderPergunta(); }, 1200);
}

function mostrarResultado(){
  document.getElementById('r-score').textContent = score;
  let msg='', sub='';
  if(score===10){msg='🏆 PERFEITO!';sub='Você é um craque da Copa!';}
  else if(score>=8){msg='⭐ EXCELENTE!';sub='Você conhece muito de futebol!';}
  else if(score>=6){msg='👍 BOM RESULTADO!';sub='Continue treinando seus conhecimentos.';}
  else if(score>=4){msg='😅 PODE MELHORAR';sub='Revise o álbum e tente novamente!';}
  else{msg='🤔 QUE PENA!';sub='Explore as seções do app e aprenda mais!';}
  document.getElementById('r-msg').textContent = msg;
  document.getElementById('r-sub').textContent = sub;
  showQuizScreen('qs-result');
}

function reiniciarQuiz(){
  showQuizScreen('qs-intro');
}

filtrarGrupo('D', null);
