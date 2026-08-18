// importar apenas as funções a serem utilizadas do fs
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";

// 1. definição do tipo do dado (model)
type Livro = {
    titulo: string;
    autor: string;
    ano: number;
    lido: boolean;
};

// 2. lista inical de dados (mock data)
const livros: Livro[] = [
    {titulo: "Dom Casmurro", autor: "Machado de Assis", ano: 1899, lido: false},
    {titulo: "1984", autor: "George Orwell", ano: 1945, lido: true}
    // adicione mais livros aqui
];

// 3. verificação e criação do diretório "dados"
const pasta ="./dados";
if (!existsSync(pasta)) {
    mkdirSync(pasta);
};

// 4. salvando os dados convertidos na pasta em json
const caminho = `${pasta}/livros.json`;
writeFileSync(caminho, JSON.stringify(livros, null, 2));
console.log("dados salvos com sucesso!");

// 5. lendo os dados novamente e convertendo em objetos
const textoLido = readFileSync(caminho, "utf-8");
const livrosRecuperados: Livro[] = JSON.parse(textoLido);

//6. exibição formatada
console.log("\n ==== LIVROS RECUPERADOS ==== ");
livrosRecuperados.forEach((livro, index) => {
    const status = livro.lido ? "Lido" : "Não lido";
    console.log(`${index + 1}. ${livro.titulo} - ${livro.autor} (${livro.ano}) - ${status}`)
});