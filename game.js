let vidaJogador = 50;
const defesaJogador = 13;

let vidaDragao = 75;
const defesaDragao = 10;

let turno = 1;

function rolarDado() {
  return Math.floor(Math.random() * 20) + 1;
}

function logar(mensagem) {
  const logDiv = document.getElementById("log");
  logDiv.innerHTML += `<p>${mensagem}</p>`;
  logDiv.scrollTop = logDiv.scrollHeight;
}

function animarHit(id) {
  const el = document.getElementById(id);
  el.classList.remove("hit");
  void el.offsetWidth;
  el.classList.add("hit");
  setTimeout(() => el.classList.remove("hit"), 350);
}

function atualizarTela() {
  const vidaJogadorReal = Math.max(vidaJogador, 0);
  const vidaDragaoReal  = Math.max(vidaDragao, 0);

  document.getElementById("vidaJogador").innerText = vidaJogadorReal;
  document.getElementById("vidaDragao").innerText  = vidaDragaoReal;

  atualizarBarraHP("hp-jogador", vidaJogadorReal, 50);
  atualizarBarraHP("hp-dragao",  vidaDragaoReal,  75);
}

function atualizarBarraHP(id, vida, maxVida) {
  const barra = document.getElementById(id);
  const pct   = (vida / maxVida) * 100;

  barra.style.width = pct + "%";
  barra.classList.remove("medio", "baixo");
  if (pct <= 25) {
    barra.classList.add("baixo");
  } else if (pct <= 50) {
    barra.classList.add("medio");
  }
}

function atacar(dano) {
  if (vidaJogador <= 0 || vidaDragao <= 0) return;

  logar(`<strong>— Turno ${turno} —</strong>`);

  const dadoJogador = rolarDado();
  logar(`Voce rolou: ${dadoJogador}`);

  if (dadoJogador > defesaDragao) {
    vidaDragao -= dano;
    logar(`Voce acertou o dragao! (-${dano} vida)`);
    animarHit("dragao");
  } else {
    logar("Seu ataque errou!");
  }

  atualizarTela();

  if (vidaDragao <= 0) {
    logar("<strong>Voce derrotou o dragao! +99999 XP</strong>");
    desativarBotoes();
    turno++;
    return;
  }

  turnoDragao();
  turno++;
}

function turnoDragao() {
  const dadoDragao = rolarDado();
  logar(`O dragao rolou: ${dadoDragao}`);

  if (dadoDragao > defesaJogador) {
    vidaJogador -= 7;
    logar("O dragao soltou uma rajada de fogo! (-7 vida)");
    animarHit("cavaleiro");
  } else {
    logar("O dragao errou o ataque!");
  }

  atualizarTela();

  if (vidaJogador <= 0) {
    logar("<strong>Voce foi derrotado!</strong>");
    desativarBotoes();
  }
}

function desativarBotoes() {
  document.querySelectorAll("button:not(#btn-reiniciar)").forEach(btn => btn.disabled = true);
}

function reiniciar() {
  vidaJogador = 50;
  vidaDragao  = 75;
  turno       = 1;

  document.querySelectorAll("button").forEach(btn => btn.disabled = false);
  document.getElementById("log").innerHTML = "";

  atualizarTela();
}
