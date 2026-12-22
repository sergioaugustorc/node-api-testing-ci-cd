import { describe, test, after } from 'node:test';
import request from 'supertest';
import app from '#src/app.js';
import conexao from '#db/singleton-connection.js';
import assert from 'node:assert';

describe('Registrar Venda', () => {
    after(async () => {
        await conexao.destroy();
    });
    test('Registra uma venda no boleto', async () => {
        // Arrange
        const book = await criarLivro({ titulo: 'Livro Teste'});
        // Act
        const response = await request(app)
            .post('/vendas')
            .send({
                livro_id: book.id,
                forma_pagamento: 'BOLETO',
                valor: 100,
            }).expect(201).then((res) => res.body.content);

        // Assert
        assert.strictEqual(response.livro_id, book.id);
        assert.strictEqual(response.forma_pagamento, 'BOLETO');
        assert.strictEqual(response.valor, 100);
    });
});

async function criarLivro(parcialData) {
    const [autor] = await conexao('autores').insert({
        nome: 'Autor Teste',
        nacionalidade: 'Brasileira',
    }).returning('*');

    const [editora] = await conexao('editoras').insert({
        nome: 'Editora Teste',
        email: 'editora@teste.com',
        cidade: 'São Paulo',
    }).returning('*');

    const dadosLivro = {
        titulo: 'Livro Teste',
        paginas: 200,
        autor_id: autor.id,
        editora_id: editora.id,
        ...parcialData,
    };

    const [livro] = await conexao('livros').insert(dadosLivro).returning('*');
    
    return livro;
}