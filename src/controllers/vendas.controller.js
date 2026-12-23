import Venda from '#models/venda.js';
import { calcularValorVenda } from '#domain/calcular-valor-venda.js';

export class VendasController {
  constructor(databaseConnection) {
    Venda.configurarDB(databaseConnection);
  }

  async cadastrarVenda(req, res) {
    const { livro_id, forma_pagamento, valor } = req.body;
    if (livro_id == null || !forma_pagamento || valor == null) {
      return res.status(400).json({
        message: 'Dados inválidos',
        type: 'INVALID_DATA',
      });
    }
    const valorFinal = calcularValorVenda(valor, forma_pagamento);
    const venda = new Venda({ livro_id, forma_pagamento, valor: valorFinal });
    try {
      const resposta = await venda.salvar();
      return res
        .status(201)
        .json({ message: 'venda criada', content: resposta });
    } catch (err) {
      return res.status(500).json(err.message);
    }
  }
}
