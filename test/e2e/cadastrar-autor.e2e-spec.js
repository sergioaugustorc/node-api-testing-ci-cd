import { describe, test, after } from 'node:test';
import request from 'supertest';
import app from '#src/app.js';
import conexao from '#db/singleton-connection.js';
import assert from 'node:assert';

describe('Cadastrar Autor', () => {
    after(async () => {
        await conexao.destroy();
    });
    test('Retorna os dados do autor cadastrado quando os dados são válidos (201)', async () => {
        const response = await request(app).post('/autores').send({
            nome: 'Autor Teste Novo',
            nacionalidade: 'Brasileira'
        }).expect(201)
        .expect((response) => {
            const responseData = response.body.content;
            assert.strictEqual(typeof responseData.id, 'number');
            assert.strictEqual(responseData.nome, 'Autor Teste Novo');
            assert.strictEqual(responseData.nacionalidade, 'Brasileira');
        }).
        then((response) => response.body.content);

        const autorInDatabase = await conexao('autores').where({ id: response.id }).first();
        assert.strictEqual(autorInDatabase.nome, 'Autor Teste Novo');
        assert.strictEqual(autorInDatabase.nacionalidade, 'Brasileira');
    });
     test('Retorna um erro ao tentar cadastrar um autor com dados inválidos (400).', async () => {
        await request(app).post('/autores').send({
            nome: '',
            nacionalidade: ''
        }).expect(400)
        .expect((response) => {
            const messageType = response.body.type;
            assert.strictEqual(messageType, 'INVALID_DATA');
        })
    });
});