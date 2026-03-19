import React, { useMemo, useState } from "react";
import {
  TrendingUp,
  PiggyBank,
  Layers,
  CreditCard,
  Wallet,
  Share2,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LineChart,
  Line,
  Legend,
} from "recharts";
import "./index.css";

const colors = {
  primary: "#F26A21",
  dark: "#333333",
  light: "#F8F8F8",
  gray: "#6B7280",
  success: "#10B981",
  amber: "#F59E0B",
};

const trimestrais = [
  { t: "1º TRI", vendasBrutas: 572890.14, deducoes: 108080.34, vendasLiquidas: 490882.91, custos: 184103.88, lucro: -3275.07 },
  { t: "2º TRI", vendasBrutas: 879849.28, deducoes: 169198.63, vendasLiquidas: 749095.81, custos: 405599.28, lucro: 20503.48 },
  { t: "3º TRI", vendasBrutas: 596860.42, deducoes: 117987.37, vendasLiquidas: 506090.21, custos: 239507.64, lucro: -15653.51 },
  { t: "4º TRI", vendasBrutas: 727191.76, deducoes: 169363.59, vendasLiquidas: 605067.33, custos: 247169.91, lucro: 44702.63 },
];

const saldosPorTri = {
  "1º TRI": {
    disp: 180662.8,
    cr: 250360.61,
    est: 332982.78,
    ac: 770409.76,
    pc: 945472.99,
    forn: 492834.02,
    trib: 21762.95,
    emp: 258000.0,
    lucAcum: 121042.74,
    lucDist: 50000.0,
  },
  "2º TRI": {
    disp: 118336.74,
    cr: 458199.01,
    est: 266820.31,
    ac: 844649.56,
    pc: 995223.93,
    forn: 537852.96,
    trib: 35288.53,
    emp: 258000.0,
    lucAcum: 121042.74,
    lucDist: 50000.0,
  },
  "3º TRI": {
    disp: 67601.07,
    cr: 312631.51,
    est: 262900.2,
    ac: 647701.98,
    pc: 859944.48,
    forn: 482781.41,
    trib: 17653.59,
    emp: 228000.0,
    lucAcum: 121042.74,
    lucDist: 100000.0,
  },
  "4º TRI": {
    disp: 65019.51,
    cr: 366969.15,
    est: 263050.81,
    ac: 695790.94,
    pc: 859345.43,
    forn: 508587.82,
    trib: 35308.4,
    emp: 228000.0,
    lucAcum: 27060.83,
    lucDist: 0.0,
  },
};

const analiseVertical = {
  "1º TRI": {
    pessoal: { valor: 123203.5, pct: 25.1 },
    ocupacao: { valor: 124904.38, pct: 25.44 },
    vendas: { valor: 27433.31, pct: 5.59 },
  },
  "2º TRI": {
    pessoal: { valor: 143385.12, pct: 19.14 },
    ocupacao: { valor: 96662.25, pct: 12.9 },
    vendas: { valor: 51467.47, pct: 6.87 },
  },
  "3º TRI": {
    pessoal: { valor: 119864.85, pct: 23.68 },
    ocupacao: { valor: 96834.61, pct: 19.13 },
    vendas: { valor: 30680.31, pct: 6.06 },
  },
  "4º TRI": {
    pessoal: { valor: 129718.57, pct: 21.44 },
    ocupacao: { valor: 102988.67, pct: 17.02 },
    vendas: { valor: 34831.21, pct: 5.76 },
  },
  Todos: {
    pessoal: { valor: 516172.04, pct: 21.95 },
    ocupacao: { valor: 421389.91, pct: 17.92 },
    vendas: { valor: 144412.3, pct: 6.14 },
  },
};

const lucratividadeTri = {
  "1º TRI": -0.67,
  "2º TRI": 2.74,
  "3º TRI": -3.09,
  "4º TRI": 7.39,
  Todos: 1.97,
};

const tabs = [
  ["resumo", "Resumo"],
  ["vendas", "Vendas & Margens"],
  ["indices", "Indicadores"],
  ["parecer", "Parecer"],
  ["demo", "Demonstrativos"],
];

function Card({ children, bg = "#fff", className = "" }) {
  return (
    <div className={`card ${className}`} style={{ background: bg }}>
      {children}
    </div>
  );
}

export default function App() {
  const [periodoSelecionado, setPeriodoSelecionado] = useState("Todos");
  const [tab, setTab] = useState("resumo");

  const data = useMemo(
    () =>
      periodoSelecionado === "Todos"
        ? trimestrais
        : trimestrais.filter((x) => x.t === periodoSelecionado),
    [periodoSelecionado]
  );

  const sum = (k) => data.reduce((acc, it) => acc + it[k], 0);

  const vendasBrutas = sum("vendasBrutas");
  const deducoes = sum("deducoes");
  const receitaLiquida1 = vendasBrutas;
  const vendasLiquidas = sum("vendasLiquidas");
  const custos = sum("custos");
  const lucro = sum("lucro");
  const margemBrutaPct =
    vendasLiquidas > 0 ? (vendasLiquidas - custos) / vendasLiquidas : 0;

  const ultimoTri = trimestrais[trimestrais.length - 1]?.t;
  const saldo =
    periodoSelecionado === "Todos"
      ? saldosPorTri[ultimoTri]
      : saldosPorTri[periodoSelecionado];

  const { disp, cr, est, ac, pc, forn, trib, emp, lucAcum, lucDist } = saldo;

  const lc = ac && pc ? ac / pc : null;
  const ls = ac && pc && est > 0 ? (ac - est) / pc : null;
  const li = pc ? disp / pc : null;

  const currency = (v) =>
    Number(v).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  const show = (v) =>
    v === null || v === undefined || Number.isNaN(v) ? "—" : v.toFixed(2);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert("Link copiado.");
    } catch {
      alert("Não foi possível copiar o link.");
    }
  };

  return (
    <div className="page">
      <header className="topbar">
        <div className="container topbar-inner">
          <div className="brand-group">
            <div className="brand-pill">NBRAUPP</div>
            <div className="brand-subtitle">
              DUNNAS — Análise Contábil-Financeira • 2025
            </div>
          </div>

          <div className="toolbar">
            <label className="toolbar-label">Filtrar período:</label>
            <select
              value={periodoSelecionado}
              onChange={(e) => setPeriodoSelecionado(e.target.value)}
              className="select"
            >
              <option>Todos</option>
              <option>1º TRI</option>
              <option>2º TRI</option>
              <option>3º TRI</option>
              <option>4º TRI</option>
            </select>
            <button className="button-primary" onClick={copyLink}>
              <Share2 size={16} />
              Copiar link
            </button>
          </div>
        </div>
      </header>

      <main className="container main">
        <div className="tabs">
          {tabs.map(([id, label]) => (
            <button
              key={id}
              className={`tab ${tab === id ? "tab-active" : ""}`}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "resumo" && (
          <section className="section">
            <div className="metrics-grid">
              {[
                {
                  title: "Receita Líquida (Acumulada)",
                  value: vendasLiquidas,
                  icon: <TrendingUp size={20} />,
                  bg: "#FFF4ED",
                },
                {
                  title: "Lucro líquido",
                  value: lucro,
                  icon: <PiggyBank size={20} />,
                  bg: "#FFF9EA",
                },
                {
                  title: "Disponibilidades",
                  value: disp,
                  icon: <Wallet size={20} />,
                  bg: "#EFF6FF",
                },
                {
                  title: "Contas a receber",
                  value: cr,
                  icon: <CreditCard size={20} />,
                  bg: "#FEF3C7",
                },
                {
                  title: "Estoque",
                  value: est,
                  icon: <Layers size={20} />,
                  bg: "#EEF2FF",
                },
                {
                  title: "Fornecedores a pagar",
                  value: forn,
                  icon: <CreditCard size={20} />,
                  bg: "#FEE2E2",
                },
              ].map((c) => (
                <Card key={c.title} bg={c.bg} className="metric-card">
                  <div className="metric-top">
                    <span className="metric-title">{c.title}</span>
                    <span className="metric-icon">{c.icon}</span>
                  </div>
                  <div className="metric-value">{currency(c.value)}</div>
                </Card>
              ))}
            </div>

            <Card>
              <h3 className="section-title">Resumo Executivo</h3>

              {periodoSelecionado === "1º TRI" && (
                <div className="text-stack">
                  <p>
                    O 1º trimestre apresentou receita líquida de{" "}
                    <b>{currency(vendasLiquidas)}</b>, com prejuízo líquido de{" "}
                    <b>{currency(lucro)}</b>. Mesmo com margem bruta positiva, o
                    resultado foi pressionado pelo peso das despesas operacionais
                    e financeiras no início do exercício.
                  </p>
                  <p>
                    O fechamento mostrou disponibilidades de{" "}
                    <b>{currency(disp)}</b>, contas a receber de{" "}
                    <b>{currency(cr)}</b> e estoque de <b>{currency(est)}</b>,
                    com estrutura de capital de giro apertada frente ao passivo
                    circulante.
                  </p>
                  <p>
                    A prioridade gerencial do período é reforçar caixa, acelerar
                    giro de estoque e melhorar conversão das vendas em resultado
                    líquido.
                  </p>
                </div>
              )}

              {periodoSelecionado === "2º TRI" && (
                <div className="text-stack">
                  <p>
                    O 2º trimestre representou recuperação operacional, com
                    receita líquida de <b>{currency(vendasLiquidas)}</b> e lucro
                    líquido de <b>{currency(lucro)}</b>. O período se beneficiou
                    da sazonalidade comercial e de maior diluição dos custos
                    fixos.
                  </p>
                  <p>
                    O aumento das contas a receber para <b>{currency(cr)}</b>{" "}
                    acompanhou o crescimento das vendas, enquanto o caixa
                    encerrou o período em <b>{currency(disp)}</b>, ainda
                    exigindo disciplina de capital de giro.
                  </p>
                  <p>
                    A melhora do trimestre confirma potencial comercial, mas a
                    sustentabilidade depende de controle contínuo das despesas e
                    do ritmo de recebimento.
                  </p>
                </div>
              )}

              {periodoSelecionado === "3º TRI" && (
                <div className="text-stack">
                  <p>
                    No 3º trimestre houve desaceleração do desempenho, com
                    receita líquida de <b>{currency(vendasLiquidas)}</b> e
                    prejuízo líquido de <b>{currency(lucro)}</b>. A operação
                    voltou a sentir pressão das despesas sobre a margem gerada.
                  </p>
                  <p>
                    O caixa caiu para <b>{currency(disp)}</b>, enquanto o ativo
                    circulante perdeu força e o passivo de curto prazo
                    permaneceu elevado, indicando maior sensibilidade
                    financeira.
                  </p>
                  <p>
                    O foco deve ser ajuste de estrutura, fortalecimento do caixa
                    e preparação do mix para o último trimestre, evitando
                    carregar custos fixos acima da capacidade de geração de
                    resultado.
                  </p>
                </div>
              )}

              {periodoSelecionado === "4º TRI" && (
                <div className="text-stack">
                  <p>
                    O 4º trimestre encerrou o ano com retomada do lucro,
                    somando receita líquida de <b>{currency(vendasLiquidas)}</b>{" "}
                    e resultado líquido de <b>{currency(lucro)}</b>. A
                    sazonalidade favoreceu o desempenho comercial e a absorção
                    de parte da estrutura fixa.
                  </p>
                  <p>
                    Apesar da melhora do resultado, o fechamento mostra
                    disponibilidades reduzidas em <b>{currency(disp)}</b>, o
                    que reforça atenção ao ciclo financeiro e à necessidade de
                    preservação do caixa.
                  </p>
                  <p>
                    A empresa termina o exercício com sinal de recuperação,
                    porém ainda dependente de disciplina operacional e
                    financeira para sustentar o desempenho no curto prazo.
                  </p>
                </div>
              )}

              {periodoSelecionado === "Todos" && (
                <div className="text-stack">
                  <p>
                    O acumulado de janeiro a dezembro evidencia receita líquida
                    de <b>{currency(vendasLiquidas)}</b> e lucro líquido total
                    de <b>{currency(lucro)}</b>. O ano foi marcado por oscilação
                    entre trimestres, com recuperação relevante no 2º e no 4º
                    TRI.
                  </p>
                  <p>
                    O fechamento do exercício mostra caixa de{" "}
                    <b>{currency(disp)}</b>, contas a receber de{" "}
                    <b>{currency(cr)}</b> e estoque de <b>{currency(est)}</b>,
                    com pressão de capital de giro e liquidez de curto prazo
                    abaixo do ideal.
                  </p>
                  <p>
                    A margem bruta consolidada de{" "}
                    <b>{(margemBrutaPct * 100).toFixed(1)}%</b> é positiva, mas
                    o lucro final foi comprimido pelo peso das despesas
                    operacionais, especialmente folha e ocupação. O negócio
                    demonstra capacidade comercial, porém com baixa eficiência
                    estrutural.
                  </p>
                </div>
              )}
            </Card>
          </section>
        )}

        {tab === "vendas" && (
          <section className="section">
            <Card>
              <h3 className="section-title">Vendas Brutas x Deduções</h3>
              <p className="helper-text">
                O custo da mercadoria vendida e os encargos sobre vendas
                impactam diretamente a capacidade de geração de margem. A
                operação demonstrou boa tração comercial, mas sensível ao peso
                das deduções e da estrutura de custos.
              </p>
              <div className="chart-wrap">
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="t" />
                    <YAxis tickFormatter={(v) => currency(v)} />
                    <Tooltip formatter={(v) => currency(Number(v))} />
                    <Legend />
                    <Bar dataKey="custos" name="Custos" fill={colors.gray} radius={8} />
                    <Bar
                      dataKey="vendasBrutas"
                      name="Vendas Brutas"
                      fill={colors.primary}
                      radius={8}
                    />
                    <Bar
                      dataKey="deducoes"
                      name="Deduções"
                      fill={colors.amber}
                      radius={8}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="helper-text">
                A leitura dos trimestres mostra que a empresa mantém boa margem
                bruta, porém o ganho final depende do controle simultâneo de
                CMV, devoluções, impostos e despesas operacionais.
              </p>
            </Card>

            <Card>
              <h3 className="section-title">Lucro Líquido por Trimestre</h3>
              <p className="helper-text">
                A oscilação do lucro evidencia dependência de sazonalidade e de
                melhor diluição da estrutura fixa. Trimestres com receita menor
                ficaram mais pressionados pelo peso das despesas operacionais.
              </p>
              <div className="chart-wrap">
                <ResponsiveContainer width="100%" height={240}>
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="t" />
                    <YAxis tickFormatter={(v) => currency(v)} />
                    <Tooltip formatter={(v) => currency(Number(v))} />
                    <Legend />
                    <Line
                      dataKey="lucro"
                      name="Lucro Líquido"
                      stroke={colors.success}
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </section>
        )}

        {tab === "indices" && (
          <section className="section">
            <Card>
              <h3 className="section-title">Indicadores Financeiros</h3>
              <p className="helper-text">
                Os indicadores abaixo mostram a capacidade da empresa em honrar
                obrigações de curto prazo e transformar vendas em segurança
                financeira.
              </p>

              <div className="text-stack">
                <div>
                  <p>
                    <b>Liquidez Corrente:</b> {show(lc)}
                  </p>
                  <p className="helper-text">
                    Mede se o ativo circulante é suficiente para cobrir o
                    passivo circulante. No fechamento anual, o índice abaixo de
                    1 mostra pressão de curto prazo.
                  </p>
                </div>
                <div>
                  <p>
                    <b>Liquidez Seca:</b> {show(ls)}
                  </p>
                  <p className="helper-text">
                    Exclui o estoque da análise. O indicador reduzido evidencia
                    dependência da venda das mercadorias para sustentar
                    compromissos imediatos.
                  </p>
                </div>
                <div>
                  <p>
                    <b>Liquidez Imediata:</b> {show(li)}
                  </p>
                  <p className="helper-text">
                    Mostra a cobertura imediata apenas com caixa e equivalentes.
                    O patamar baixo reforça a necessidade de gestão rigorosa do
                    fluxo de caixa.
                  </p>
                </div>
                <div>
                  <p>
                    <b>Margem Bruta:</b> {(margemBrutaPct * 100).toFixed(1)}%
                  </p>
                  <p className="helper-text">
                    Indica quanto sobra após os custos diretos. A margem é
                    saudável, mas ainda insuficiente para compensar
                    integralmente o peso da estrutura operacional.
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="section-title">
                Análise Vertical da DRE — % sobre Receita Líquida
              </h3>
              <p className="helper-text">
                Destaques da estrutura de resultado considerando a Receita
                Líquida 2 como base de 100%.
              </p>

              <div className="text-stack">
                <p>
                  <b>Custo com pessoal geral:</b>{" "}
                  {currency(analiseVertical[periodoSelecionado].pessoal.valor)}{" "}
                  <span className="muted">
                    ({analiseVertical[periodoSelecionado].pessoal.pct.toFixed(2)}%)
                  </span>
                </p>
                <p>
                  <b>Custo total de ocupação:</b>{" "}
                  {currency(analiseVertical[periodoSelecionado].ocupacao.valor)}{" "}
                  <span className="muted">
                    ({analiseVertical[periodoSelecionado].ocupacao.pct.toFixed(2)}%)
                  </span>
                </p>
                <p>
                  <b>Despesas com vendas:</b>{" "}
                  {currency(analiseVertical[periodoSelecionado].vendas.valor)}{" "}
                  <span className="muted">
                    ({analiseVertical[periodoSelecionado].vendas.pct.toFixed(2)}%)
                  </span>
                </p>
                <p>
                  <b>Lucratividade do período:</b>{" "}
                  <span className="muted">
                    ({lucratividadeTri[periodoSelecionado].toFixed(2)}%)
                  </span>
                </p>
              </div>

              <p className="helper-text">
                A leitura evidencia que os maiores impactos sobre a receita
                líquida estão concentrados em pessoal, ocupação e despesas com
                vendas. A lucratividade apresenta forte oscilação entre os
                trimestres, com prejuízos no início e no terceiro período, e
                recuperação relevante no fechamento do exercício.
              </p>
            </Card>
          </section>
        )}

        {tab === "parecer" && (
          <section className="section">
            <Card>
              <h3 className="section-title">Parecer Técnico</h3>

              {periodoSelecionado === "1º TRI" && (
                <div className="text-stack">
                  <p>
                    O 1º trimestre fechou com prejuízo e liquidez pressionada,
                    indicando que a margem gerada não foi suficiente para
                    absorver o peso das despesas operacionais no início do
                    exercício.
                  </p>
                  <p>
                    Recomenda-se reforçar capital de giro, revisar ritmo de
                    compras e ajustar a estrutura de gastos fixos para preservar
                    caixa e reduzir exposição de curto prazo.
                  </p>
                  <p>
                    A prioridade é melhorar eficiência operacional e converter
                    receita em resultado líquido consistente nos trimestres
                    seguintes.
                  </p>
                </div>
              )}

              {periodoSelecionado === "2º TRI" && (
                <div className="text-stack">
                  <p>
                    O 2º trimestre demonstrou recuperação operacional, com
                    melhor aproveitamento da sazonalidade e resultado positivo,
                    confirmando capacidade comercial da empresa.
                  </p>
                  <p>
                    Apesar da melhora, a operação ainda requer disciplina sobre
                    custos e despesas para impedir que o ganho de faturamento
                    seja consumido pela estrutura fixa.
                  </p>
                  <p>
                    A recomendação é preservar caixa, acompanhar recebíveis e
                    manter rigor na gestão de folha, ocupação e despesas
                    financeiras.
                  </p>
                </div>
              )}

              {periodoSelecionado === "3º TRI" && (
                <div className="text-stack">
                  <p>
                    O 3º trimestre voltou a apresentar prejuízo, revelando
                    fragilidade na sustentação da rentabilidade fora dos
                    períodos de maior sazonalidade.
                  </p>
                  <p>
                    O comportamento do caixa e da liquidez sugere atenção
                    imediata ao capital de giro, com foco em recebimento,
                    renegociação de despesas e controle de estoques.
                  </p>
                  <p>
                    O período exige ajustes estruturais para que o crescimento
                    de vendas se converta em resultado mais estável e
                    previsível.
                  </p>
                </div>
              )}

              {periodoSelecionado === "4º TRI" && (
                <div className="text-stack">
                  <p>
                    O 4º trimestre confirmou retomada do lucro, apoiada pela
                    sazonalidade típica do varejo e melhor diluição da estrutura
                    operacional.
                  </p>
                  <p>
                    Ainda assim, o caixa de fechamento permanece baixo, o que
                    exige cautela na virada do exercício e forte acompanhamento
                    dos compromissos de curto prazo.
                  </p>
                  <p>
                    A recomendação é consolidar a recuperação com foco em fluxo
                    de caixa, redução de despesas fixas e manutenção da margem
                    comercial.
                  </p>
                </div>
              )}

              {periodoSelecionado === "Todos" && (
                <div className="text-stack">
                  <p>
                    No acumulado do ano, a empresa demonstrou capacidade de
                    venda e margem bruta saudável, porém com rentabilidade
                    líquida reduzida em função do elevado peso das despesas
                    operacionais.
                  </p>
                  <p>
                    A situação patrimonial evidencia pressão de capital de giro,
                    com liquidez de curto prazo abaixo do ideal e redução de
                    disponibilidades ao longo do exercício.
                  </p>
                  <p>
                    Prioridades para o próximo ciclo: reduzir despesas
                    estruturais, preservar caixa, acelerar recebíveis e
                    sustentar a margem comercial com maior eficiência
                    operacional.
                  </p>
                </div>
              )}
            </Card>
          </section>
        )}

        {tab === "demo" && (
          <section className="section demo-grid">
            <Card>
              <h3 className="section-title">DRE Resumida</h3>
              <div className="text-stack compact">
                <p>Vendas Brutas: {currency(vendasBrutas)}</p>
                <p>Receita Líquida 1: {currency(receitaLiquida1)}</p>
                <p>Deduções: {currency(deducoes)}</p>
                <p>Receita Líquida 2: {currency(vendasLiquidas)}</p>
                <p>Custos: {currency(custos)}</p>
                <p>Lucro Líquido: {currency(lucro)}</p>
              </div>
            </Card>

            <Card>
              <h3 className="section-title">Balanço Patrimonial (Fechamento)</h3>
              <div className="text-stack compact">
                <p>Ativo Circulante: {ac ? currency(ac) : "—"}</p>
                <p>Passivo Circulante: {pc ? currency(pc) : "—"}</p>
                <p>Disponibilidades: {currency(disp)}</p>
                <p>Clientes: {currency(cr)}</p>
                <p>Estoque: {currency(est)}</p>
                <p>Fornecedores: {currency(forn)}</p>
                <p>Obrigações Tributárias: {currency(trib)}</p>
                <p>Empréstimos e Financiamentos: {currency(emp)}</p>
                <p>Lucros Acumulados: {currency(lucAcum)}</p>
                <p>Lucro Distribuído: {currency(lucDist)}</p>
              </div>
            </Card>
          </section>
        )}

        <footer className="footer">
          <span>
            Elaborado por: <b>Carlos Ranniê</b>
          </span>
          <span className="footer-badge">NBRAUPP Contabilidade</span>
        </footer>
      </main>
    </div>
  );
}
