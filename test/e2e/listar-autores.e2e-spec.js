import { describe, test, after, beforeEach } from 'node:test';
import request from 'supertest';
import app from '#src/app.js';
import conexao from '#db/singleton-connection.js';
import assert from 'node:assert';

describe('Listar Autores', () => {
    after(async () => {
        await conexao.destroy();
    });
    beforeEach(async () => {
        await conexao('autores').delete();
    });
    test("Retorna uma lista contendo os dados dos autores quando existe ao menos um autor cadastrado (200).", async() => {
        const jrrTolkienResponse = await request(app)
            .post('/autores').send({
                nome: 'J.R.R. Tolkien',
                nacionalidade: 'Britânica'
            })
            .expect(201)
            .then((response) => response.body.content);
        
        const jkRowlingResponse = await request(app)
            .post('/autores').send({
                nome: 'J.K. Rowling',
                nacionalidade: 'Britânica'
            })
            .expect(201)
            .then((response) => response.body.content);

        await request(app).get('/autores')
            .expect(200)
            .expect([jrrTolkienResponse, jkRowlingResponse]);
    });
    test("Retorna uma lista vazia quando não existem autores cadastrados (200).", async() => {
        await request(app)
            .get('/autores')
            .expect(200)
            .expect((response) => {
                const responseData = response.body;
                assert.strictEqual(Array.isArray(responseData), true);
                assert.strictEqual(responseData.length, 0);
            });
    });
});