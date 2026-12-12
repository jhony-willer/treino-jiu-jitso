// ============================================================
// ARQUIVO 3 de 3: app.js
// Pense nele como o CEREBRO da pagina.
// Ele guarda os dados do treino e reage aos cliques.
//
// Voce so precisa mexer no PASSO 1 para mudar o treino.
// ============================================================

// PASSO 1 - OS DADOS DO TREINO
// Agora sao 3 dias: "segunda", "quarta" e "sexta".
// Treino full body simples, pensado para jiu-jitsu todos os dias,
// trabalho das 5h as 16h e dores no ombro e na lombar.
// Exercicio novo: na primeira semana, ache a carga e termine
// com 2 repeticoes sobrando. Nao force a carga sugerida.
const TREINOS = {
  segunda: [
    { nome: "Agachamento Goblet", series: 3, reps: "8", carga: 34, obs: "Desce como se fosse sentar." },
    { nome: "Supino com Halteres", series: 3, reps: "8", carga: 26, obs: "Carga de cada halter. Cotovelo a 45 graus." },
    { nome: "Puxada Frontal na Polia", series: 3, reps: "10", carga: 55, obs: "Puxa ate o peito, sem balancar." },
    { nome: "Mesa Flexora ou Cadeira Flexora", series: 3, reps: "12", carga: 40, obs: "Controla a volta, protege o joelho." },
    { nome: "Elevacao Lateral", series: 2, reps: "12", carga: 8, obs: "Leve, so ate a altura do ombro. Se doer, pare." },
    { nome: "Panturrilha em Pe", series: 2, reps: "15", carga: 50, obs: "Pausa 1 seg em cima." },
    { nome: "Prancha", series: 2, reps: "30 a 45 seg", carga: 0, obs: "Corpo reto, barriga firme." },
  ],
  quarta: [
    { nome: "Elevacao Pelvica - Ponte de Gluteo", series: 3, reps: "10", carga: 36, obs: "Pausa 1 seg no topo." },
    { nome: "Remada Baixa ou Articulada", series: 3, reps: "10", carga: 40, obs: "Primeira semana: ache a carga, 2 reps sobrando." },
    { nome: "Supino Maquina ou Inclinado Leve", series: 3, reps: "10", carga: 20, obs: "Primeira semana: ache a carga. Sem dor no ombro." },
    { nome: "Cadeira Extensora", series: 3, reps: "12", carga: 40, obs: "Primeira semana: ache a carga, controla a volta." },
    { nome: "Rosca Direta", series: 2, reps: "12", carga: 14, obs: "Alterne com o triceps para ganhar tempo." },
    { nome: "Triceps na Corda", series: 2, reps: "12", carga: 25, obs: "Primeira semana: ache a carga, cotovelo firme." },
    { nome: "Abdominal Infra", series: 2, reps: "12", carga: 0, obs: "Devagar, sem puxar o pescoco." },
  ],
  sexta: [
    { nome: "Agachamento Bulgaro", series: 2, reps: "8 cada perna", carga: 16, obs: "Um pe apoiado no banco atras. Leve e controlado." },
    { nome: "Puxada Articulada ou Pulldown", series: 3, reps: "10", carga: 50, obs: "Primeira semana: ache a carga, 2 reps sobrando." },
    { nome: "Remada Maquina ou Unilateral", series: 3, reps: "10", carga: 30, obs: "Costas firmes, sem girar o tronco." },
    { nome: "Flexora Sentada", series: 3, reps: "12", carga: 40, obs: "Controla a volta." },
    { nome: "Elevacao Lateral", series: 2, reps: "12", carga: 8, obs: "Leve, so ate a altura do ombro. Se doer, pare." },
    { nome: "Panturrilha no Smith ou em Pe", series: 2, reps: "15", carga: 50, obs: "Pausa 1 seg em cima." },
    { nome: "Prancha", series: 2, reps: "30 a 45 seg", carga: 0, obs: "Fecha a semana igual a segunda." },
  ],
};

// PASSO 2 - A MEMORIA DO APP
let diaAtual = "segunda";
let feito = {};
let cargas = {};

// PASSO 3 - ACHAR OS LUGARES DA TELA
const listaEl = document.getElementById("lista-treino");
const historicoEl = document.getElementById("historico");
const mensagemEl = document.getElementById("mensagem");

// PASSO 4 - MOSTRAR O TREINO NA TELA
function mostrarTreino() {
  const treino = TREINOS[diaAtual];
  listaEl.innerHTML = "";
  feito = {};

  treino.forEach(function (ex, i) {
    const div = document.createElement("div");
    div.className = "exercicio";
    const cargaTexto = ex.carga ? ex.carga + " kg" : "peso corporal";
    div.innerHTML =
      "<h3>" + (i + 1) + ". " + ex.nome + "</h3>" +
      "<p>" + ex.series + "x " + ex.reps + " - Sugerida: " + cargaTexto + "</p>" +
      "<p>" + ex.obs + "</p>" +
      "<div>" +
        Array.from({ length: ex.series }, function (_, s) {
          return '<button class="serie" data-ex="' + i + '" data-serie="' + s + '">Serie ' + (s + 1) + "</button>";
        }).join("") +
      "</div>" +
      (ex.carga ? '<label>Sua carga (kg)<input type="number" data-carga="' + i + '" value="' + (cargas[i] ?? ex.carga) + '"></label>' : "");

    listaEl.appendChild(div);
  });

  document.querySelectorAll(".serie").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const chave = btn.dataset.ex + "-" + btn.dataset.serie;
      feito[chave] = !feito[chave];
      btn.classList.toggle("feita", feito[chave]);
    });
  });

  document.querySelectorAll("[data-carga]").forEach(function (input) {
    input.addEventListener("change", function () {
      cargas[input.dataset.carga] = Number(input.value);
    });
  });

  // Pinta o botao do dia atual.
  ["segunda", "quarta", "sexta"].forEach(function (dia) {
    document.getElementById("btn-" + dia).classList.toggle("ativo", diaAtual === dia);
  });
  mostrarHistorico();
}

// PASSO 5 - MOSTRAR O HISTORICO
function mostrarHistorico() {
  const historico = JSON.parse(localStorage.getItem("treino-historico") || "[]");
  if (historico.length === 0) {
    historicoEl.innerHTML = "<p>Nenhum treino salvo ainda.</p>";
    return;
  }
  historicoEl.innerHTML = historico.slice(-5).reverse().map(function (h) {
    return "<p><strong>" + h.data + " - " + h.dia + "</strong><br>Cargas: " + h.cargas.join(" / ") + "</p>";
  }).join("");
}

// PASSO 6 - LIGAR OS BOTOES PRINCIPAIS
["segunda", "quarta", "sexta"].forEach(function (dia) {
  document.getElementById("btn-" + dia).addEventListener("click", function () {
    diaAtual = dia; cargas = {}; mostrarTreino();
  });
});

document.getElementById("btn-salvar").addEventListener("click", function () {
  const treino = TREINOS[diaAtual];
  const cargasSalvas = treino.map(function (ex, i) { return cargas[i] ?? ex.carga; });
  const historico = JSON.parse(localStorage.getItem("treino-historico") || "[]");
  historico.push({ data: new Date().toLocaleDateString("pt-BR"), dia: diaAtual, cargas: cargasSalvas });
  localStorage.setItem("treino-historico", JSON.stringify(historico));
  mensagemEl.textContent = "Treino salvo! Bom trabalho.";
  mostrarHistorico();
});

document.getElementById("btn-limpar").addEventListener("click", function () {
  feito = {}; mensagemEl.textContent = ""; mostrarTreino();
});

// PASSO 7 - COMECAR
// Abre ja no dia de hoje: segunda, quarta ou sexta.
// getDay: 1 = segunda, 3 = quarta, 5 = sexta.
const hoje = new Date().getDay();
if (hoje === 3) diaAtual = "quarta";
if (hoje === 5) diaAtual = "sexta";
mostrarTreino();
