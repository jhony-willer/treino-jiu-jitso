// ============================================================
// ARQUIVO 3 de 3: app.js
// Pense nele como o CEREBRO da pagina.
// Ele guarda os dados do treino e reage aos cliques.
// Leia de cima para baixo, na ordem. Cada bloco tem um comentario.
//
// Voce so precisa mexer no PASSO 1 para mudar o treino.
// O resto voce pode so ler por enquanto.
// ============================================================

// PASSO 1 - OS DADOS DO TREINO
// Aqui estao todos os exercicios, em portugues, como numa lista.
// "segunda" e "quinta" sao os dois dias.
// Cada exercicio tem: nome, series, reps, carga e uma dica (obs).
// Para mudar uma carga, mude so o numero depois de "carga:".
// Exemplo: carga: 32  ->  carga: 34
const TREINOS = {
  segunda: [
    { nome: "Agachamento Goblet", series: 3, reps: "8", carga: 34, obs: "Desce como se fosse sentar." },
    { nome: "Elevacao Pelvica - Ponte de Gluteo", series: 3, reps: "10", carga: 36, obs: "Pausa 1 seg no topo." },
    { nome: "Cadeira Flexora (maquina)", series: 3, reps: "12", carga: 40, obs: "Protege o joelho." },
    { nome: "Remada Unilateral com Halter", series: 3, reps: "10 cada lado", carga: 30, obs: "Mao apoiada no banco." },
    { nome: "Supino com Halteres", series: 3, reps: "8", carga: 26, obs: "Cotovelo a 45 graus do corpo." },
    { nome: "Prancha", series: 2, reps: "30 a 45 seg", carga: 0, obs: "Corpo reto, barriga firme." },
  ],
  quinta: [
    { nome: "Agachamento Goblet", series: 3, reps: "8", carga: 32, obs: "Mesma tecnica da segunda." },
    { nome: "Supino com Halteres", series: 3, reps: "8", carga: 26, obs: "Desce controlado, sobe forte." },
    { nome: "Puxada na Polia", series: 3, reps: "8", carga: 55, obs: "Puxa ate o peito." },
    { nome: "Agachamento Bulgaro", series: 2, reps: "8 cada perna", carga: 16, obs: "Um pe apoiado no banco atras." },
    { nome: "Rosca Direta + Panturrilha", series: 2, reps: "12 + 15", carga: 14, obs: "Faz rosca, depois panturrilha." },
    { nome: "Prancha", series: 2, reps: "30 a 45 seg", carga: 0, obs: "Fecha igual a segunda." },
  ],
};

// PASSO 2 - A MEMORIA DO APP
// "diaAtual" guarda qual dia esta na tela agora.
// "feito" guarda quais series voce ja marcou.
// "cargas" guarda a carga que voce digitou.
let diaAtual = "segunda";
let feito = {};
let cargas = {};

// PASSO 3 - ACHAR OS LUGARES DA TELA
// getElementById procura um elemento pelo id que esta no HTML.
// Exemplo: no HTML tem <section id="lista-treino">, aqui pegamos ela.
const listaEl = document.getElementById("lista-treino");
const historicoEl = document.getElementById("historico");
const mensagemEl = document.getElementById("mensagem");

// PASSO 4 - MOSTRAR O TREINO NA TELA
// Esta funcao limpa a lista e desenha os exercicios do dia atual.
// Ela e chamada toda vez que voce troca de dia.
function mostrarTreino() {
  const treino = TREINOS[diaAtual];
  listaEl.innerHTML = "";
  feito = {};

  // forEach = "para cada exercicio da lista, faca isso:"
  treino.forEach(function (ex, i) {
    const div = document.createElement("div");
    div.className = "exercicio";
    const cargaTexto = ex.carga ? ex.carga + " kg" : "peso corporal";
    div.innerHTML =
      "<h3>" + (i + 1) + ". " + ex.nome + "</h3>" +
      "<p>" + ex.series + "x " + ex.reps + " - Sugerida: " + cargaTexto + "</p>" +
      "<p>" + ex.obs + "</p>" +
      "<div>" +
        // Cria um botao por serie: se series = 3, cria Serie 1, 2 e 3
        Array.from({ length: ex.series }, function (_, s) {
          return '<button class="serie" data-ex="' + i + '" data-serie="' + s + '">Serie ' + (s + 1) + "</button>";
        }).join("") +
      "</div>" +
      (ex.carga ? '<label>Sua carga (kg)<input type="number" data-carga="' + i + '" value="' + (cargas[i] ?? ex.carga) + '"></label>' : "");

    listaEl.appendChild(div);
  });

  // Depois de desenhar, ligamos o clique de cada botao de serie.
  document.querySelectorAll(".serie").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const chave = btn.dataset.ex + "-" + btn.dataset.serie;
      feito[chave] = !feito[chave]; // inverte: se estava marcado, desmarca
      btn.classList.toggle("feita", feito[chave]);
    });
  });

  // E ligamos a mudanca de cada campo de carga.
  document.querySelectorAll("[data-carga]").forEach(function (input) {
    input.addEventListener("change", function () {
      cargas[input.dataset.carga] = Number(input.value);
    });
  });

  // Pinta o botao do dia atual de verde.
  document.getElementById("btn-segunda").classList.toggle("ativo", diaAtual === "segunda");
  document.getElementById("btn-quinta").classList.toggle("ativo", diaAtual === "quinta");
  mostrarHistorico();
}

// PASSO 5 - MOSTRAR O HISTORICO
// O historico fica guardado no navegador, em localStorage.
// E como um caderninho que o navegador guarda para voce.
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
document.getElementById("btn-segunda").addEventListener("click", function () {
  diaAtual = "segunda"; cargas = {}; mostrarTreino();
});
document.getElementById("btn-quinta").addEventListener("click", function () {
  diaAtual = "quinta"; cargas = {}; mostrarTreino();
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
// Se hoje for quinta, ja abre na quinta. Senao, abre na segunda.
if (new Date().getDay() === 4) diaAtual = "quinta";
mostrarTreino();
