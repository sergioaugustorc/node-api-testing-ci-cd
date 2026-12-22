class Venda {
  static db;

  static configurarDB(db) {
    this.db = db;
  }

  constructor({
    id,
    livro_id,
    forma_pagamento,
    valor,
    created_at,
    updated_at,
  }) {
    this.id = id;
    this.livro_id = livro_id;
    this.forma_pagamento = forma_pagamento;
    this.valor = valor;
    this.created_at = created_at || new Date().toISOString();
    this.updated_at = updated_at || new Date().toISOString();
  }

  async criar() {
    const [venda] = await Venda.db('vendas')
      .insert({
        livro_id: this.livro_id,
        tipo_pagamento: this.forma_pagamento,
        valor: this.valor,
        created_at: this.created_at,
        updated_at: this.updated_at,
      }, '*');

    return {
      id: venda.id,
      livro_id: venda.livro_id,
      forma_pagamento: venda.tipo_pagamento,
      valor: venda.valor,
      created_at: venda.created_at,
      updated_at: venda.updated_at,
    };
  }

  async salvar() {
    return this.criar();
  }
}

export default Venda;
