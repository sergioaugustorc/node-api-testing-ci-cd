import test, { after, describe, before } from 'node:test';
import Autor from '#src/models/autor.js';
import assert from 'node:assert/strict';
import conexao from '#db/singleton-connection.js';
import { limparBanco } from '#src/commands/limpar-banco.command.js';

before(async () => {
    Autor.configurarDB(conexao);
    await limparBanco();
});
after(async () => {
    await conexao.destroy();
});
describe('Autor', () => {
    describe('Pegar Autores', () => {
        test('Retorna uma lista de autores', async() => {
            // Arrange
            const autoresEsperados = await conexao('autores').insert([
                { nome: 'Autor 1', nacionalidade: 'Brasileira' },
                { nome: 'Autor 2', nacionalidade: 'Americana' },
            ]).returning('*');
            // Act
            const autores = await Autor.pegarAutores();
            // Assert
            assert.deepStrictEqual(autores, autoresEsperados);
        });
    });
});

describe('Criar Autor', () => {
    test('Cria um novo autor no banco de dados', async() => {
        // Arrange
        const novoAutor = new Autor({ nome: 'Autor 3', nacionalidade: 'Canadense' });
        // Act
        const autorCriado = await novoAutor.criar();
        // Assert
        assert.strictEqual(autorCriado.nome, novoAutor.nome);
        assert.strictEqual(autorCriado.nacionalidade, novoAutor.nacionalidade);
        assert(typeof autorCriado.id === 'number');

        const autorNoBanco = await conexao('autores').where({ id: autorCriado.id }).first();
        assert.deepStrictEqual(autorNoBanco, autorCriado);
    });
});
