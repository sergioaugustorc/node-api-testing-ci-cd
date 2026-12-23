export function calcularValorVenda(valor, formaPagamento) {
  if (formaPagamento === 'CARTAO') {
    return valor * 1.05; // 5% de acréscimo para pagamento no cartão
  } else if (formaPagamento === 'BOLETO') {
    return valor * 1; // Sem acréscimo para pagamento no boleto
  }
  else if (formaPagamento === 'DINHEIRO') {
    return valor * 1; // Sem acréscimo para pagamento no dinheiro
  }
  else if (formaPagamento === 'PIX') {
    return valor * 0.90; // 10% de desconto para pagamento via PIX
  }
   else {
    throw new Error('Forma de pagamento inválida');
  }
}