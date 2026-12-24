import test, { describe, it } from 'node:test';
import Autor from '#src/models/autor.js';
import assert from 'node:assert/strict';

describe('Autor', () => {
    describe('constructor', () => {
        test('Cria uma instância de Autor com todos os campos', () => {
            // Arrange
            const autorData = {
                id: 1,
                nome: 'Teste Sérgio',
                nacionalidade: 'Brasileira',
                created_at: '2023-01-01T00:00:00Z',
                updated_at: '2023-01-01T00:00:00Z',
            }
            // Act
            const autor = new Autor(autorData);
            // Assert
            assert.strictEqual(autor.id, autorData.id);
            assert.strictEqual(autor.nome, autorData.nome);
            assert.strictEqual(autor.nacionalidade, autorData.nacionalidade);
            assert.strictEqual(autor.created_at, autorData.created_at);
            assert.strictEqual(autor.updated_at, autorData.updated_at);
        });
        test('Cria uma instância de Autor com campos opcinionais faltando', () => {
            // Arrange
            const autorData = {
                id: 1,
                nome: 'Teste Sérgio',
                nacionalidade: 'Brasileira',
            };
            // Act
            const autor = new Autor(autorData);
            // Assert
            assert.strictEqual(autor.id, autorData.id);
            assert.strictEqual(autor.nome, autorData.nome);
            assert.strictEqual(autor.nacionalidade, autorData.nacionalidade);
            assert(typeof autor.created_at === 'string');
            assert(typeof autor.updated_at === 'string');
        });
    });
    describe('Pegar Autores', () => {
        test('Retorna uma lista de autores', async() => {
            // Arrange
            const autoresEsperados = [
                { id: 1, nome: 'Autor 1', nacionalidade: 'Brasileira', created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' },
                { id: 2, nome: 'Autor 2', nacionalidade: 'Americana', created_at: '2023-01-02T00:00:00Z', updated_at: '2023-01-02T00:00:00Z' },
            ];
            const mockDb = {
                select: () => ({
                    from: () => autoresEsperados
                })
            };
            Autor.configurarDB(mockDb);
            // Act
            const autores = await Autor.pegarAutores();
            // Assert
            assert.deepStrictEqual(autores, autoresEsperados);
        });
    });
});
