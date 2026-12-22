import Venda from '#models/venda.js';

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

    const venda = new Venda({ livro_id, forma_pagamento, valor });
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
