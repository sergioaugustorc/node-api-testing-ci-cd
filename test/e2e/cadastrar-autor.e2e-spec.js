import { describe, test, after } from 'node:test';
import request from 'supertest';
import app from '#src/app.js';
import conexao from '#db/singleton-connection.js';
import assert from 'node:assert';

describe('Cadastrar Autor', () => {
    after(async () => {
        await conexao.destroy();
    });
    test('Retorna os dados do autor cadastrado quando os dados são válidos', async () => {
        await request(app).post('/autores').send({
            nome: 'Autor Teste',
            nacionalidade: 'Brasileira'
        }).expect(201)
        .expect((response) => {
            const responseData = response.body.content;
            assert.strictEqual(responseData.nome, 'Autor Teste');
            assert.strictEqual(responseData.nacionalidade, 'Brasileira');
        })
    });
});