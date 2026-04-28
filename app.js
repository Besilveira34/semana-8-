const catalogo = [
    {
        id: 1,
        titulo: "John Wick",
        tipo: "Filme",
        ano: 2014,
        generos: ["Acao", "Suspense"],
        nota: 8.7,
        assistido: true
    },
    {
        id: 2,
        titulo: "Dark",
        tipo: "Serie",
        ano: 2017,
        generos: ["Ficcao", "Drama"],
        nota: 9.3,
        assistido: true
    },
    {
        id: 3,
        titulo: "Inception",
        tipo: "Filme",
        ano: 2010,
        generos: ["Ficcao", "Acao"],
        nota: 9.2,
        assistido: true
    },
    {
        id: 4,
        titulo: "Game of Thrones",
        tipo: "Serie",
        ano: 2011,
        generos: ["Fantasia", "Drama"],
        nota: 9,
        assistido: true
    },
    {
        id: 5,
        titulo: "The Boys",
        tipo: "Serie",
        ano: 2019,
        generos: ["Acao", "Comedia"],
        nota: 8.8,
        assistido: true
    },
    {
        id: 6,
        titulo: "Parasita",
        tipo: "Filme",
        ano: 2019,
        generos: ["Drama", "Suspense"],
        nota: 9.1,
        assistido: false
    }
];

console.log(catalogo);

console.log("Título primeiro item:");
console.log(catalogo[0].titulo);

console.log("Ano do último item:");
console.log(catalogo[catalogo.length - 1].ano);

console.log("Segundo gênero do terceiro item:");
if (catalogo[2].generos.length > 1) {
    console.log(catalogo[2].generos[1]);
} else {
    console.log("O terceiro item possui apenas um gênero.");
}

console.log("=== LISTAGEM DOS ITENS ===");
catalogo.forEach(item => {
    console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
});

const titulosEmCaixaAlta = catalogo.map(item => item.titulo.toUpperCase());

console.log("=== TITULOS EM MAIUSCULO ===");
console.log(titulosEmCaixaAlta);

const naoAssistidos = catalogo.filter(item => item.assistido === false);

console.log("=== ITENS NAO ASSISTIDOS ===");
console.log(`Quantidade: ${naoAssistidos.length}`);
console.log(naoAssistidos);

const itemNotaAlta = catalogo.find(item => item.nota >= 9);

console.log("=== PRIMEIRO ITEM COM NOTA >= 9 ===");
if (itemNotaAlta) {
    console.log(`Titulo: ${itemNotaAlta.titulo}`);
    console.log(`Nota: ${itemNotaAlta.nota}`);
} else {
    console.log("Nenhum item com nota maior ou igual a 9 foi encontrado.");
}

const somaNotas = catalogo.reduce((acumulador, item) => {
    return acumulador + item.nota;
}, 0);

const mediaNotas = somaNotas / catalogo.length;

const assistidos = catalogo.filter(item => item.assistido);

const somaAssistidos = assistidos.reduce((acumulador, item) => {
    return acumulador + item.nota;
}, 0);

const mediaAssistidos = somaAssistidos / assistidos.length;

console.log("=== MEDIAS ===");
console.log(`Media geral: ${mediaNotas.toFixed(2)}`);
console.log(`Media dos assistidos: ${mediaAssistidos.toFixed(2)}`);

const existeItemAntigo = catalogo.some(item => item.ano < 2000);

const todosTemGenero = catalogo.every(item => item.generos.length > 0);

console.log("=== VERIFICACOES ===");
console.log(`Existe item antes do ano 2000? ${existeItemAntigo}`);
console.log(`Todos os itens possuem pelo menos 1 genero? ${todosTemGenero}`);

const totalItens = catalogo.length;

const quantidadeFilmes = catalogo.filter(item => item.tipo.toLowerCase() === "filme").length;

const quantidadeSeries = catalogo.filter(item => item.tipo.toLowerCase() === "serie").length;

const quantidadeNaoAssistidos = catalogo.filter(item => item.assistido === false).length;

const mediaGeral = (
    catalogo.reduce((acumulador, item) => acumulador + item.nota, 0) / catalogo.length
).toFixed(2);

const ranking = [...catalogo]
    .sort((a, b) => b.nota - a.nota)
    .slice(0, 3);

const output = document.getElementById("output");

output.innerHTML = `
    <h2>Resumo do Catálogo</h2>

    <p><strong>Total de itens:</strong> ${totalItens}</p>

    <p><strong>Quantidade de filmes:</strong> ${quantidadeFilmes}</p>

    <p><strong>Quantidade de séries:</strong> ${quantidadeSeries}</p>

    <p><strong>Quantidade de não assistidos:</strong> ${quantidadeNaoAssistidos}</p>

    <p><strong>Média geral das notas:</strong> ${mediaGeral}</p>

    <h3>Top 3 Maiores Notas</h3>

    <ol>
        ${ranking.map(item => `
            <li>${item.titulo} - Nota ${item.nota}</li>
        `).join("")}
    </ol>
`;