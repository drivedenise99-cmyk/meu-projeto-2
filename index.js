// 1. Simulação do estoque (Resolve após 1 segundo)
const verificarEstoque = (produtoId) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (produtoId > 0) {
                resolve("Estoque verificado com sucesso!");
            } else {
                reject(new Error("Falta de estoque."));
            }
        }, 1000);
    });
};

// 2. Simulação do pagamento (Resolve após 1,5 segundos)
const processarPagamento = (valor) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (valor > 0) {
                resolve("Status: Pago!");
            } else {
                reject(new Error("Saldo insuficiente."));
            }
        }, 1500);
    });
};

// 3 e 4. Função principal assíncrona com Async/Await e Try/Catch
async function finalizarCompra(produtoId, valorTotal) {
    try {
        console.log("Iniciando checkout...");
        
        // Executa o passo 1 sequencialmente
        const resultadoEstoque = await verificarEstoque(produtoId);
        console.log(resultadoEstoque);
        
        // Executa o passo 2 sequencialmente
        const resultadoPagamento = await processarPagamento(valorTotal);
        console.log(resultadoPagamento);
        
        console.log("Compra finalizada com sucesso! 🎉");
    } catch (erro) {
        // Captura o erro amigavelmente caso qualquer etapa falhe
        console.error("Ops! Ocorreu um problema na sua operação:", erro.message);
    }
}

// --- Testando o código ---
// Para testar o sucesso:
finalizarCompra(5, 120.00);

// Para testar falha de estoque (id menor ou igual a zero):
// finalizarCompra(0, 120.00);