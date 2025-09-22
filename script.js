// Lista de crimes (com artigos)
const crimes = [
    { nome: "Artigo 1 - Desacato", pena: 15, multa: 15000, fianca: 0 },
    { nome: "Artigo 2 - Desobediência", pena: 15, multa: 15000, fianca: 0 },
    { nome: "Artigo 3 - Fuga", pena: 20, multa: 20000, fianca: 0 },
    { nome: "Artigo 4 - Dano ao Patrimônio Público", pena: 10, multa: 10000, fianca: 0 },
    { nome: "Artigo 5 - Direção Perigosa", pena: 20, multa: 30000, fianca: 0 },
    { nome: "Artigo 6 - Resistência à Prisão", pena: 25, multa: 20000, fianca: 0 },
    { nome: "Artigo 7 - Roubo ao Caixa Eletrônico", pena: 25, multa: 15000, fianca: 0 },
    { nome: "Artigo 8 - Posse de Itens Ilegais", pena: 20, multa: 20000, fianca: 0 },
    { nome: "Artigo 9 - Uso de Máscara (Ocultação Facial)", pena: 40, multa: 40000, fianca: 0 },
    { nome: "Artigo 10 - Dinheiro Sujo (Menos de 20K)", pena: 15, multa: 15000, fianca: 0 },
    { nome: "Artigo 11 - Dinheiro Sujo (Acima de 50K)", pena: 25, multa: 25000, fianca: 0 },
    { nome: "Artigo 12 - Tentativa de Fuga", pena: 15, multa: 15000, fianca: 0 },
    { nome: "Artigo 13 - Roubo de Veículos", pena: 20, multa: 20000, fianca: 0 },
    { nome: "Artigo 14 - Invasão à Propriedade Privada", pena: 25, multa: 25000, fianca: 0 },
    { nome: "Artigo 15 - Invasão à Propriedade Militar", pena: 35, multa: 50000, fianca: 0 },
    { nome: "Artigo 16 - Tráfico de Armas/Coletes", pena: 60, multa: 50000, fianca: 0 },
    { nome: "Artigo 17 - Uso de Traje Militar", pena: 20, multa: 20000, fianca: 0 },
    { nome: "Artigo 18 - Simulacro", pena: 15, multa: 15000, fianca: 0 },
    { nome: "Artigo 19 - Tentativa de Assalto", pena: 25, multa: 25000, fianca: 0 },
    { nome: "Artigo 20 - Ameaça", pena: 35, multa: 35000, fianca: 0 },
    { nome: "Artigo 21 - Agressão", pena: 35, multa: 35000, fianca: 0 },
    { nome: "Artigo 22 - Difamação", pena: 25, multa: 25000, fianca: 0 },
    { nome: "Artigo 23 - Falsidade Ideológica", pena: 40, multa: 40000, fianca: 0 },
    { nome: "Artigo 24 - Tráfico de Drogas", pena: 35, multa: 35000, fianca: 0 },
    { nome: "Artigo 25 - Calúnia", pena: 25, multa: 25000, fianca: 0 },
    { nome: "Artigo 26 - Omissão de Socorro", pena: 50, multa: 60000, fianca: 0 },
    { nome: "Artigo 27 - Excesso de Multa", pena: 40, multa: 100000, fianca: 0 },
    { nome: "Artigo 28 - Porte Ilegal (Fuzil)", pena: 60, multa: 100000, fianca: 0 },
    { nome: "Artigo 29 - Porte Ilegal (Calibre 12)", pena: 60, multa: 100000, fianca: 0 },
    { nome: "Artigo 30 - Porte Ilegal (Submetralhadora)", pena: 50, multa: 50000, fianca: 0 },
    { nome: "Artigo 31 - Porte Ilegal (Pistola)", pena: 40, multa: 40000, fianca: 0 },
    { nome: "Artigo 32 - Porte Ilegal (Fuzil)", pena: 60, multa: 100000, fianca: 0 },
    { nome: "Artigo 33 - Porte Ilegal (Taser)", pena: 40, multa: 30000, fianca: 0 },
    { nome: "Artigo 34 - Porte Ilegal (Arma Branca)", pena: 30, multa: 25000, fianca: 0 },
    { nome: "Artigo 35 - Porte Ilegal (Colete)", pena: 50, multa: 50000, fianca: 0 },
    { nome: "Artigo 36 - Porte Ilegal (Munição)", pena: 35, multa: 50000, fianca: 0 },
    { nome: "Artigo 37 - Desacato em 2x", pena: 30, multa: 30000, fianca: 0 },
    { nome: "Artigo 38 - Desacato em 3x", pena: 45, multa: 45000, fianca: 0 },
    { nome: "Artigo 39 - Desacato em 4x", pena: 60, multa: 60000, fianca: 0 },
    { nome: "Artigo 40 - Desacato em 5x", pena: 75, multa: 75000, fianca: 0 },
    { nome: "Artigo 41 - Desacato em 6x", pena: 90, multa: 90000, fianca: 0 },
    { nome: "Artigo 42 - Desobediência em 2x", pena: 30, multa: 30000, fianca: 0 },
    { nome: "Artigo 43 - Desobediência em 3x", pena: 45, multa: 45000, fianca: 0 },
    { nome: "Artigo 44 - Desobediência em 4x", pena: 60, multa: 60000, fianca: 0 },
    { nome: "Artigo 45 - Desobediência em 5x", pena: 75, multa: 75000, fianca: 0 },
    { nome: "Artigo 46 - Desobediência em 6x", pena: 90, multa: 90000, fianca: 0 },
    { nome: "Artigo 47 - Roubo a Lojinha", pena: 35, multa: 35000, fianca: 0 },
    { nome: "Artigo 48 - Roubo a Banco", pena: 50, multa: 50000, fianca: 0 },
    { nome: "Artigo 49 - Homicídio", pena: 65, multa: 65000, fianca: 0 },
    { nome: "Artigo 50 - Tentativa de Homicídio", pena: 40, multa: 40000, fianca: 0 },
    { nome: "Artigo 51 - Atropelamento", pena: 25, multa: 25000, fianca: 0 },
    { nome: "Artigo 52 - Formação de Quadrilha", pena: 40, multa: 40000, fianca: 0 },
    { nome: "Artigo 53 - Roubo a Militar", pena: 55, multa: 55000, fianca: 0 },
    { nome: "Artigo 54 - Suborno", pena: 30, multa: 30000, fianca: 0 },
    { nome: "Artigo 55 - Latrocínio", pena: 65, multa: 65000, fianca: 0 },
    { nome: "Artigo 56 - Sequestro", pena: 35, multa: 35000, fianca: 0 },
    { nome: "Artigo 57 - Pena Máxima", pena: 220, multa: 220000, fianca: 0 },
    { nome: "Artigo 58 - Pena Juiz", pena: 440, multa: 440000, fianca: 0 },
    { nome: "Artigo 777 - Pena Máxima", pena: 740, multa: 440000, fianca: 0 },
];

let crimesSelecionados = [];

// Renderizar botões
function renderCrimes() {
    const container = document.getElementById("crimes-container");
    container.innerHTML = "";
    crimes.forEach((crime, i) => {
        const btn = document.createElement("button");
        btn.classList.add("crime-btn");
        btn.innerText = crime.nome;
        btn.onclick = () => toggleCrime(i, btn);
        container.appendChild(btn);
    });
}

function toggleCrime(i, btn) {
    if (crimesSelecionados.includes(i)) {
        crimesSelecionados = crimesSelecionados.filter(c => c !== i);
        btn.classList.remove("selected");
    } else {
        crimesSelecionados.push(i);
        btn.classList.add("selected");
    }
}

// Calcular ficha
function calcularFicha() {
    const nome = document.getElementById("nome-acusado-input").value;
    const passaporte = document.getElementById("passaporte-acusado-input").value;
    const fiancaPaga = document.getElementById("fianca-input").value;
    const prisaoPor = document.getElementById("prisao-input").value;
    const policiais = document.getElementById("policiais-input").value;
    const advogado = document.getElementById("advogado-input").value;
    const reducao = parseInt(document.getElementById("reducao").value);

    let totalPena = 0, totalMulta = 0, totalFianca = 0;
    let listaCrimes = [];

    crimesSelecionados.forEach(i => {
        totalPena += crimes[i].pena;
        totalMulta += crimes[i].multa;
        totalFianca += crimes[i].fianca;
        listaCrimes.push(crimes[i].nome);
    });

    const penaReduzida = Math.max(0, totalPena - (totalPena * reducao / 100));

    document.getElementById("nome-acusado").innerText = nome;
    document.getElementById("passaporte-acusado").innerText = passaporte;
    document.getElementById("total-pena").innerText = totalPena + " meses";
    document.getElementById("reducoes").innerText = reducao + "%";
    document.getElementById("pena-reduzida").innerText = penaReduzida + " meses";
    document.getElementById("total-multa").innerText = "R$ " + totalMulta;
    document.getElementById("valor-fianca").innerText = "R$ " + totalFianca;
    document.getElementById("crimes-cometidos").innerText = listaCrimes.join(", ");
    document.getElementById("fianca-paga").innerText = fiancaPaga;
    document.getElementById("prisao-por").innerText = prisaoPor;
    document.getElementById("policiais").innerText = policiais;
    document.getElementById("advogado").innerText = advogado;
}

// Copiar ficha
function copiarFicha() {
    const ficha = document.getElementById("ficha").innerText;
    navigator.clipboard.writeText(ficha);
    alert("📋 Ficha copiada com sucesso!");
}

// Resetar ficha
function resetarFicha() {
    document.querySelectorAll(".inputs input").forEach(input => input.value = "");
    document.getElementById("reducao").value = "0";
    crimesSelecionados = [];
    renderCrimes();

    document.querySelectorAll("#ficha span").forEach(span => span.innerText = "");
}

// Eventos
document.getElementById("calcular-btn").addEventListener("click", calcularFicha);
document.getElementById("copiar-btn").addEventListener("click", copiarFicha);
document.getElementById("resetar-btn").addEventListener("click", resetarFicha);

// Inicializar
renderCrimes();
