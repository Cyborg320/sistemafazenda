document.addEventListener("DOMContentLoaded", () => {

  const produtos = [
    { nome: "Sal", custo: 0.35, categoria: "Alimentos", estoque: 0 },
    { nome: "Açúcar", custo: 0.65, categoria: "Alimentos", estoque: 0 },
    { nome: "Óleo de Milho", custo: 1.75, categoria: "Alimentos", estoque: 0 },
    { nome: "Farinha de Milho", custo: 0.65, categoria: "Alimentos", estoque: 0 },
    { nome: "Fermento", custo: 0.85, categoria: "Alimentos", estoque: 0 },

    { nome: "Carne de Primeira", custo: 0.60, categoria: "Carnes", estoque: 0 },
    { nome: "Carne de Porco", custo: 0.60, categoria: "Carnes", estoque: 0 },
    { nome: "Carne de Ave", custo: 0.60, categoria: "Carnes", estoque: 0 },
    { nome: "Carne Fibrosa", custo: 0.60, categoria: "Carnes", estoque: 0 },

    { nome: "Ovos", custo: 0.15, categoria: "Alimentos", estoque: 0 },
    { nome: "Leite", custo: 0.50, categoria: "Alimentos", estoque: 0 },
    { nome: "Manteiga", custo: 1.00, categoria: "Alimentos", estoque: 0 },
    { nome: "Queijo", custo: 1.80, categoria: "Alimentos", estoque: 0 },

    { nome: "Polpas", custo: 0.75, categoria: "Alimentos", estoque: 0 },

    { nome: "Café Moído", custo: 0.80, categoria: "Alimentos", estoque: 0 },
    { nome: "Tabaco Moído", custo: 0.75, categoria: "Materiais", estoque: 0 },
    { nome: "Álcool", custo: 0.55, categoria: "Materiais", estoque: 0 },
    { nome: "Verniz", custo: 1.00, categoria: "Materiais", estoque: 0 },

    { nome: "Fertilizante", custo: 1.50, categoria: "Agricultura", estoque: 0 },
    { nome: "Fibra", custo: 0.10, categoria: "Agricultura", estoque: 0 },
    { nome: "Seiva", custo: 0.15, categoria: "Agricultura", estoque: 0 },
    { nome: "Cultivo em Geral", custo: 0.25, categoria: "Agricultura", estoque: 0 },

    { nome: "Lã", custo: 0.30, categoria: "Materiais", estoque: 0 },
    { nome: "Linha de Algodão", custo: 1.25, categoria: "Materiais", estoque: 0 },
    { nome: "Tábuas de madeira macia", custo: 0.30, categoria: "Materiais", estoque: 0 },
    { nome: "Tábuas de madeira dura", custo: 0.35, categoria: "Materiais", estoque: 0 },

    { nome: "Couro", custo: 0.25, categoria: "Materiais", estoque: 0 }
  ];

  let caixaTravado = false;
  let filtroHistoricoAtual = null;

  // ELEMENTOS HTML
  const tabelaProdutos = document.getElementById("tabelaProdutos");
  const pesquisaProduto = document.getElementById("pesquisaProduto");
  const filtroCategoria = document.getElementById("filtroCategoria");
  const produtoVendaRapida = document.getElementById("produtoVendaRapida");
  const quantidadeVendaRapida = document.getElementById("quantidadeVendaRapida");

  const caixaInicial = document.getElementById("caixaInicial");
  const retirada = document.getElementById("retirada");
  const motivoRetirada = document.getElementById("motivoRetirada");
  const responsavelRetirada = document.getElementById("responsavelRetirada");
  const dataDia = document.getElementById("dataDia");

  const totalVendidoSpan = document.getElementById("totalVendido");
  const custoTotalSpan = document.getElementById("custoTotal");
  const lucroTotalSpan = document.getElementById("lucroTotal");
  const retiradaValorSpan = document.getElementById("retiradaValor");
  const saldoFinalSpan = document.getElementById("saldoFinalCaixa");

  const historicoLista = document.getElementById("historicoLista");
  const historicoEstoqueDiv = document.getElementById("historicoEstoque");

  const totalSemana = document.getElementById("totalSemana");
  const lucroSemana = document.getElementById("lucroSemana");
  const totalMes = document.getElementById("totalMes");
  const lucroMes = document.getElementById("lucroMes");

  // ==========================
  // FUNÇÕES
  // ==========================

  function formatar(valor) {
    return Number(valor).toFixed(2);
  }

  function salvarDados() {
    const dados = {
      dataDia: dataDia.value,
      caixaInicial: caixaInicial.value,
      retirada: retirada.value,
      motivoRetirada: motivoRetirada.value,
      responsavelRetirada: responsavelRetirada.value,
      caixaTravado: caixaTravado,
      precos: {},
      quantidades: {},
      estoque: {}
    };

    produtos.forEach((p, index) => {
      const preco = document.getElementById(`preco-${index}`)?.value || 0;
      const qtd = document.getElementById(`qtd-${index}`)?.value || 0;

      dados.precos[p.nome] = preco;
      dados.quantidades[p.nome] = qtd;
      dados.estoque[p.nome] = p.estoque;
    });

    localStorage.setItem("planilhaDados", JSON.stringify(dados));
  }

  function carregarDados() {
    const dados = JSON.parse(localStorage.getItem("planilhaDados"));
    if (!dados) return;

    dataDia.value = dados.dataDia || "";
    caixaInicial.value = dados.caixaInicial || 0;
    retirada.value = dados.retirada || 0;
    motivoRetirada.value = dados.motivoRetirada || "";
    responsavelRetirada.value = dados.responsavelRetirada || "";

    caixaTravado = dados.caixaTravado || false;

    produtos.forEach(p => {
      p.estoque = parseFloat(dados.estoque?.[p.nome]) || 0;
    });
  }

  function travarCampos() {
    produtos.forEach((p, index) => {
      const preco = document.getElementById(`preco-${index}`);
      const qtd = document.getElementById(`qtd-${index}`);
      const entrada = document.getElementById(`entrada-${index}`);

      if (preco) preco.disabled = caixaTravado;
      if (qtd) qtd.disabled = caixaTravado;
      if (entrada) entrada.disabled = caixaTravado;
    });

    caixaInicial.disabled = caixaTravado;
    retirada.disabled = caixaTravado;
    motivoRetirada.disabled = caixaTravado;
    responsavelRetirada.disabled = caixaTravado;
  }

  function preencherCategorias() {
    const categorias = [...new Set(produtos.map(p => p.categoria))];

    categorias.forEach(cat => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      filtroCategoria.appendChild(opt);
    });
  }

  function preencherVendaRapida() {
    produtoVendaRapida.innerHTML = "";

    produtos.forEach((p, index) => {
      const opt = document.createElement("option");
      opt.value = index;
      opt.textContent = p.nome;
      produtoVendaRapida.appendChild(opt);
    });
  }

  function criarTabela() {
    tabelaProdutos.innerHTML = "";

    const pesquisa = pesquisaProduto.value.toLowerCase();
    const categoria = filtroCategoria.value;

    produtos.forEach((p, index) => {
      if (pesquisa && !p.nome.toLowerCase().includes(pesquisa)) return;
      if (categoria !== "todos" && p.categoria !== categoria) return;

      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${p.nome}</td>
        <td>${p.categoria}</td>
        <td><b id="estoque-${index}">${p.estoque}</b></td>
        <td>R$ ${p.custo.toFixed(2)}</td>

        <td><input type="number" step="0.01" id="preco-${index}" value="0"></td>
        <td><input type="number" step="1" id="qtd-${index}" value="0" min="0"></td>

        <td>R$ <span id="vendido-${index}">0.00</span></td>
        <td>R$ <span id="custo-${index}">0.00</span></td>
        <td>R$ <span id="lucro-${index}">0.00</span></td>

        <td><input type="number" step="1" id="entrada-${index}" value="0" min="0"></td>
      `;

      tabelaProdutos.appendChild(tr);

      // EVENTOS
      document.getElementById(`preco-${index}`).addEventListener("input", () => {
        if (caixaTravado) return;
        calcularTotais();
        salvarDados();
      });

      document.getElementById(`qtd-${index}`).addEventListener("input", () => {
        if (caixaTravado) return;
        calcularTotais();
        salvarDados();
      });

      document.getElementById(`entrada-${index}`).addEventListener("change", () => {
        if (caixaTravado) return;
        registrarEntradaEstoque(index);
      });
    });

    carregarValoresInputs();
    travarCampos();
    calcularTotais();
  }

  function carregarValoresInputs() {
    const dados = JSON.parse(localStorage.getItem("planilhaDados"));
    if (!dados) return;

    produtos.forEach((p, index) => {
      const precoInput = document.getElementById(`preco-${index}`);
      const qtdInput = document.getElementById(`qtd-${index}`);

      if (precoInput) precoInput.value = dados.precos?.[p.nome] || 0;
      if (qtdInput) qtdInput.value = dados.quantidades?.[p.nome] || 0;
    });
  }

  function calcularTotais() {
    let totalVendido = 0;
    let custoTotal = 0;
    let lucroTotal = 0;

    produtos.forEach((p, index) => {
      const preco = parseFloat(document.getElementById(`preco-${index}`)?.value) || 0;
      const qtd = parseFloat(document.getElementById(`qtd-${index}`)?.value) || 0;

      const total = preco * qtd;
      const custo = p.custo * qtd;
      const lucro = total - custo;

      const vendidoSpan = document.getElementById(`vendido-${index}`);
      const custoSpan = document.getElementById(`custo-${index}`);
      const lucroSpan = document.getElementById(`lucro-${index}`);

      if (vendidoSpan) vendidoSpan.innerText = formatar(total);
      if (custoSpan) custoSpan.innerText = formatar(custo);
      if (lucroSpan) lucroSpan.innerText = formatar(lucro);

      totalVendido += total;
      custoTotal += custo;
      lucroTotal += lucro;
    });

    const caixa = parseFloat(caixaInicial.value) || 0;
    const ret = parseFloat(retirada.value) || 0;

    const saldoFinal = (caixa + totalVendido) - ret;

    totalVendidoSpan.innerText = formatar(totalVendido);
    custoTotalSpan.innerText = formatar(custoTotal);
    lucroTotalSpan.innerText = formatar(lucroTotal);
    retiradaValorSpan.innerText = formatar(ret);
    saldoFinalSpan.innerText = formatar(saldoFinal);
  }

  function registrarEntradaEstoque(index) {
    const entrada = parseFloat(document.getElementById(`entrada-${index}`).value) || 0;
    if (entrada <= 0) return;

    produtos[index].estoque += entrada;
    document.getElementById(`estoque-${index}`).innerText = produtos[index].estoque;
    document.getElementById(`entrada-${index}`).value = 0;

    const historico = JSON.parse(localStorage.getItem("historicoEstoque")) || [];
    historico.unshift({
      data: new Date().toLocaleString(),
      produto: produtos[index].nome,
      quantidade: entrada,
      estoqueAtual: produtos[index].estoque
    });

    localStorage.setItem("historicoEstoque", JSON.stringify(historico));
    salvarDados();
    mostrarHistoricoEstoque();
  }

  function mostrarHistoricoEstoque() {
    const historico = JSON.parse(localStorage.getItem("historicoEstoque")) || [];
    historicoEstoqueDiv.innerHTML = "";

    if (historico.length === 0) {
      historicoEstoqueDiv.innerHTML = `<p class="smallText">Nenhuma entrada registrada.</p>`;
      return;
    }

    historico.slice(0, 10).forEach(item => {
      historicoEstoqueDiv.innerHTML += `
        <div class="historicoBox">
          <p><b>📅 Data:</b> ${item.data}</p>
          <p><b>📦 Produto:</b> ${item.produto}</p>
          <p><b>➕ Entrada:</b> ${item.quantidade}</p>
          <p><b>📌 Estoque Atual:</b> ${item.estoqueAtual}</p>
        </div>
      `;
    });
  }

  function atualizarRelatorios() {
    const historico = JSON.parse(localStorage.getItem("historicoCaixaDetalhado")) || [];

    const hoje = new Date();
    const inicioSemana = new Date(hoje);
    inicioSemana.setDate(hoje.getDate() - hoje.getDay());

    const inicioMes = new Date(hoje.getFullYear(), hoje.getMonth(), 1);

    let totalSem = 0;
    let lucroSem = 0;
    let totalM = 0;
    let lucroM = 0;

    historico.forEach(dia => {
      const data = new Date(dia.data);

      const total = parseFloat(dia.totalVendido) || 0;
      const lucro = parseFloat(dia.lucroTotal) || 0;

      if (data >= inicioSemana) {
        totalSem += total;
        lucroSem += lucro;
      }

      if (data >= inicioMes) {
        totalM += total;
        lucroM += lucro;
      }
    });

    totalSemana.innerText = formatar(totalSem);
    lucroSemana.innerText = formatar(lucroSem);
    totalMes.innerText = formatar(totalM);
    lucroMes.innerText = formatar(lucroM);
  }

  function mostrarHistorico() {
    const historico = JSON.parse(localStorage.getItem("historicoCaixaDetalhado")) || [];
    historicoLista.innerHTML = "";

    const filtrado = filtroHistoricoAtual
      ? historico.filter(h => h.data === filtroHistoricoAtual)
      : historico;

    if (filtrado.length === 0) {
      historicoLista.innerHTML = `<p class="smallText">Nenhum histórico encontrado.</p>`;
      return;
    }

    filtrado.forEach(dia => {
      let html = `
        <div class="historicoBox">
          <h3>📅 ${dia.data}</h3>
          <p><b>Caixa Inicial:</b> R$ ${dia.caixaInicial}</p>
          <p><b>Retirada:</b> R$ ${dia.retirada}</p>
          <p><b>Motivo:</b> ${dia.motivoRetirada || "Nenhum"}</p>
          <p><b>Responsável:</b> ${dia.responsavelRetirada || "Nenhum"}</p>
          <p><b>Total Vendido:</b> R$ ${dia.totalVendido}</p>
          <p><b>Lucro Total:</b> R$ ${dia.lucroTotal}</p>
          <p><b>Saldo Final:</b> R$ ${dia.saldoFinal}</p>

          <div class="tableWrap">
            <table>
              <thead>
                <tr>
                  <th>Produto</th>
                  <th>Categoria</th>
                  <th>Qtd</th>
                  <th>Preço</th>
                  <th>Total</th>
                  <th>Custo</th>
                  <th>Lucro</th>
                </tr>
              </thead>
              <tbody>
      `;

      if (!dia.itens || dia.itens.length === 0) {
        html += `<tr><td colspan="7">Nenhum produto vendido</td></tr>`;
      } else {
        dia.itens.forEach(item => {
          html += `
            <tr>
              <td>${item.produto}</td>
              <td>${item.categoria}</td>
              <td>${item.quantidade}</td>
              <td>R$ ${formatar(item.precoVenda)}</td>
              <td>R$ ${formatar(item.totalVendido)}</td>
              <td>R$ ${formatar(item.custoTotal)}</td>
              <td>R$ ${formatar(item.lucro)}</td>
            </tr>
          `;
        });
      }

      html += `
              </tbody>
            </table>
          </div>
        </div>
      `;

      historicoLista.innerHTML += html;
    });
  }

  // ==========================
  // FUNÇÕES GLOBAIS (BOTÕES)
  // ==========================

  window.adicionarVendaRapida = function () {
    if (caixaTravado) {
      alert("⚠️ Caixa está fechado. Reabra para editar.");
      return;
    }

    const index = parseInt(produtoVendaRapida.value);
    const qtd = parseFloat(quantidadeVendaRapida.value) || 0;

    if (qtd <= 0) return;

    const qtdInput = document.getElementById(`qtd-${index}`);
    qtdInput.value = (parseFloat(qtdInput.value) || 0) + qtd;

    calcularTotais();
    salvarDados();
  };

  window.fecharCaixa = function () {
    if (caixaTravado) {
      alert("⚠️ O caixa já está fechado.");
      return;
    }

    const ret = parseFloat(retirada.value) || 0;
    const motivo = motivoRetirada.value.trim();
    const resp = responsavelRetirada.value.trim();

    if (ret > 0 && motivo === "") {
      alert("⚠️ Você precisa justificar a retirada!");
      return;
    }

    if (ret > 0 && resp === "") {
      alert("⚠️ Você precisa colocar quem fez a retirada!");
      return;
    }

    const historico = JSON.parse(localStorage.getItem("historicoCaixaDetalhado")) || [];
    const itens = [];

    produtos.forEach((p, index) => {
      const qtd = parseFloat(document.getElementById(`qtd-${index}`)?.value) || 0;
      const precoVenda = parseFloat(document.getElementById(`preco-${index}`)?.value) || 0;

      if (qtd > 0) {
        itens.push({
          produto: p.nome,
          categoria: p.categoria,
          quantidade: qtd,
          precoVenda: precoVenda,
          totalVendido: qtd * precoVenda,
          custoTotal: qtd * p.custo,
          lucro: (qtd * precoVenda) - (qtd * p.custo)
        });

        p.estoque -= qtd;
        if (p.estoque < 0) p.estoque = 0;
      }
    });

    const registro = {
      data: dataDia.value || "Sem Data",
      caixaInicial: caixaInicial.value || 0,
      retirada: ret,
      motivoRetirada: motivo,
      responsavelRetirada: resp,
      totalVendido: totalVendidoSpan.innerText,
      custoTotal: custoTotalSpan.innerText,
      lucroTotal: lucroTotalSpan.innerText,
      saldoFinal: saldoFinalSpan.innerText,
      itens: itens
    };

    historico.unshift(registro);
    localStorage.setItem("historicoCaixaDetalhado", JSON.stringify(historico));

    caixaTravado = true;
    salvarDados();

    criarTabela();
    mostrarHistorico();
    atualizarRelatorios();

    alert("✅ Caixa fechado e travado!");
  };

  window.reabrirCaixa = function () {
    if (confirm("Deseja reabrir o caixa e permitir edição novamente?")) {
      caixaTravado = false;
      salvarDados();
      criarTabela();
    }
  };

  window.limparDia = function () {
    if (confirm("Tem certeza que deseja limpar as vendas do dia?")) {
      produtos.forEach((p, index) => {
        const qtdInput = document.getElementById(`qtd-${index}`);
        if (qtdInput) qtdInput.value = 0;
      });

      retirada.value = 0;
      motivoRetirada.value = "";
      responsavelRetirada.value = "";

      caixaTravado = false;
      calcularTotais();
      salvarDados();
      criarTabela();
    }
  };

  window.exportarCSV = function () {
    const historico = JSON.parse(localStorage.getItem("historicoCaixaDetalhado")) || [];
    if (historico.length === 0) {
      alert("Nenhum histórico para exportar.");
      return;
    }

    let csv = "Data,Produto,Categoria,Quantidade,Preço,Total,Custo,Lucro,Retirada,Motivo,Responsável,Saldo Final\n";

    historico.forEach(dia => {
      (dia.itens || []).forEach(item => {
        csv += `${dia.data},${item.produto},${item.categoria},${item.quantidade},${item.precoVenda},${item.totalVendido},${item.custoTotal},${item.lucro},${dia.retirada},"${dia.motivoRetirada}","${dia.responsavelRetirada}",${dia.saldoFinal}\n`;
      });
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "historico_fazenda.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  window.filtrarHistorico = function () {
    const filtro = document.getElementById("filtroDataHistorico").value;
    if (!filtro) return;

    filtroHistoricoAtual = filtro;
    mostrarHistorico();
  };

  window.limparFiltroHistorico = function () {
    filtroHistoricoAtual = null;
    document.getElementById("filtroDataHistorico").value = "";
    mostrarHistorico();
  };

  // ==========================
  // EVENTOS AUTOMÁTICOS
  // ==========================

  pesquisaProduto.addEventListener("input", criarTabela);
  filtroCategoria.addEventListener("change", criarTabela);

  caixaInicial.addEventListener("input", () => {
    calcularTotais();
    salvarDados();
  });

  retirada.addEventListener("input", () => {
    calcularTotais();
    salvarDados();
  });

  motivoRetirada.addEventListener("input", salvarDados);
  responsavelRetirada.addEventListener("input", salvarDados);
  dataDia.addEventListener("input", salvarDados);

  // ==========================
  // INICIALIZAÇÃO
  // ==========================

  preencherCategorias();
  preencherVendaRapida();
  carregarDados();
  criarTabela();
  calcularTotais();
  mostrarHistorico();
  mostrarHistoricoEstoque();
  atualizarRelatorios();

});