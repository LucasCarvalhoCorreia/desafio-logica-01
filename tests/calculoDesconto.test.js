//Testar a função calcularDescontoDaCompra

//Informa o caminho do arquivo que fica a função
const { calcularDescontoDaCompra } = require('../src/calculoDesconto');

//Chama a função de calculo de desconto e armazena na caixa
const valorFinalDoProduto = calcularDescontoDaCompra (500,60);

//Imprime o valor aremazenado na caixa
console.log(valorFinalDoProduto);