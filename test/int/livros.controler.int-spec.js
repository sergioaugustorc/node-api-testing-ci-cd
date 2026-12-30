import { test, describe, after } from 'node:test';
import assert from 'node:assert';
import { LivrosController } from '#controllers/livros.controller.js';
import conexao from '#db/singleton-connection.js';
import { criarLivro } from '#test/factories/livro.factory.js';

describe('LivrosController', () => {
  const sut = new LivrosController(conexao);

  test('Retorna uma lista de livros', async () => {
    // Arrange
    const livro = await criarLivro({ titulo: 'Livro Teste' });
    const req = {};

    const resSpy = {
      _status: null,
      _response: null,
      status(statusCode) {
        resSpy._status = statusCode;
        return resSpy;
      },
      json(response) {
        resSpy._response = response;
        return resSpy;
      },
      send(response) {
        resSpy._response = response;
        return resSpy;
      }
    };

    // Act
    await sut.listarLivros(req, resSpy);

    // Assert
    assert.strictEqual(resSpy._status, 200);
    assert.deepStrictEqual(resSpy._response, [livro]);
  });
});

after(async () => {
  await conexao.destroy();
});