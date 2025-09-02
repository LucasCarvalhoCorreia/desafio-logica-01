//Função de calculo de desconto de compra
function calcularDescontoDaCompra (valorDoProduto, valorDoDesconto) {
    //Calcula o desconto do produto e armazena na caixa
    const valorFinalDoProduto = valorDoProduto - valorDoDesconto;
    //Retorna o resultado na caixa
    return valorFinalDoProduto;
}

//Compartilha a função
module.exports = {
    calcularDescontoDaCompra
}