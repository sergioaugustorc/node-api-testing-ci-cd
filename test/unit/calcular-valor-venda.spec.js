import test, { describe } from 'node:test';
import {calcularValorVenda} from '#domain/calcular-valor-venda.js';
import assert from 'node:assert';

describe('Calcular Valor Venda', () => {
    const casosDeTeste = [
        { valor: 100, formaPagamento: 'CARTAO', valorEsperado: 105 },
        { valor: 100, formaPagamento: 'BOLETO', valorEsperado: 100 },
        { valor: 100, formaPagamento: 'DINHEIRO', valorEsperado: 100 },
        { valor: 100, formaPagamento: 'PIX', valorEsperado: 90 },
    ];
    casosDeTeste.forEach(({ valor, formaPagamento, valorEsperado }) => {
        test(`Calcula o valor correto para pagamento via ${formaPagamento}`, () => {
            const valorCalculado = calcularValorVenda(valor, formaPagamento);
            assert.strictEqual(valorCalculado, valorEsperado);
        });
    });
    test('Lança erro para forma de pagamento inválida', () => {
        const valor = 100;
        const pagamento = 'CHEQUE';
        assert.throws(() => calcularValorVenda(valor, pagamento), {
            message: 'Forma de pagamento inválida',
        });
    });
});