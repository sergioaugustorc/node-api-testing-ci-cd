import { describe, test, after } from 'node:test';
import request from 'supertest';
import app from '#src/app.js';
import conexao from '#db/singleton-connection.js';
import assert from 'node:assert';

describe('Buscar Autor por ID', () => {
    after(async () => {
        await conexao.destroy();
    });
    test("Retorna os dados de um autor existente (200).", async() => {
        const autorResponse = await request(app)
        .post('/autores').send({
            nome: 'Autor Teste',
            nacionalidade: 'Brasileira'
        })
        .expect(201);

        const autorId = autorResponse.body.content.id;

        await request(app)
            .get(`/autores/${autorId}`)
            .expect(200)
            .expect((response) => {
                const responseData = response.body;
                assert.strictEqual(responseData.id, autorId);
                assert.strictEqual(responseData.nome, 'Autor Teste');
                assert.strictEqual(responseData.nacionalidade, 'Brasileira');
            });
    });
    test('Retorna um erro quando o autor não existe (404)', async () => {
        await request(app)
            .get('/autores/-1')
            .expect(404)
            .expect((response) => {
                const errorCode = response.body.type;
                assert.strictEqual(errorCode, 'NOT_FOUND');
            });
    });
});