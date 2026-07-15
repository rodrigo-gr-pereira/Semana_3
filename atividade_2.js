const prompt = require('prompt-sync')();

//Parte 1 - Atividade 2
// 1-declarar variáveis
let nomeProduto = '';
let categoria;
let preco;

//variaveis auxiliares
let continuar;
let quantidadeProdutos = 0;
let somaTotal = 0;
let nomeProdutoMaisCaro = "";
let precoProdutoMaisCaro = 0;
let quantidadeEletronicos = 0;

do {
  // Entrada de dados
  let nomeProduto = prompt("Digite o nome do produto: ");
  let categoria = prompt("Digite a categoria do produto (E/V/A): ");
  let preco = parseFloat(prompt("Digite o preço do produto: "));

  // Exibição do nome
  console.log("Nome do produto:", nomeProduto.toUpperCase());

  // Validação da categoria
  switch (categoria.toUpperCase()) {
    case "E":
      console.log("Categoria: Eletrônicos");
      quantidadeEletronicos++;
      break;
    case "V":
      console.log("Categoria: Vestuário");
      break;
    case "A":
      console.log("Categoria: Alimentos");
      break;
    default:
      console.log("Categoria: Inválida");
  }

  // Classificação do preço
  if (preco <= 50) {
    console.log("Barato");
  } else if (preco <= 200) {
    console.log("Médio");
  } else {
    console.log("Caro");
  }

  // Atualização dos totais
  quantidadeProdutos++;
  somaTotal += preco;

  if (preco > precoProdutoMaisCaro) {
    precoProdutoMaisCaro = preco;
    nomeProdutoMaisCaro = nomeProduto;
  }

  // Pergunta se deseja continuar
  continuar = prompt("Deseja continuar? (S/N) ");

} while (continuar.toUpperCase() !== "N");

// Exibição final
console.log("\n=== Relatório Final ===");
console.log("Quantidade de produtos cadastrados:", quantidadeProdutos);
console.log("Soma total dos produtos cadastrados:", somaTotal.toFixed(2));
console.log("Média dos preços:", (somaTotal / quantidadeProdutos).toFixed(2));
console.log("Produto mais caro:", nomeProdutoMaisCaro, "-", precoProdutoMaisCaro.toFixed(2));
console.log("Quantidade de produtos Eletrônicos:", quantidadeEletronicos);
