
/* =========================================
   ATIVIDADES - CONTA COMIGO
========================================= */

// DADOS DEMONSTRATIVOS DAS TRANSAÇÕES

const transacoes = [

    {
        descricao: "Compras do supermercado",
        detalhe: "Compra semanal",
        grupo: "apartamento",
        categoria: "Alimentação",
        responsavel: "Você",
        data: "2026-12-01",
        valor: 185.90,
        icone: "fa-cart-shopping"
    },

    {
        descricao: "Conta de energia",
        detalhe: "Fatura de dezembro",
        grupo: "apartamento",
        categoria: "Moradia",
        responsavel: "Gustavo",
        data: "2026-12-01",
        valor: 142.50,
        icone: "fa-bolt"
    },

    {
        descricao: "Almoço no restaurante",
        detalhe: "Restaurante local",
        grupo: "viagem",
        categoria: "Alimentação",
        responsavel: "Júlia",
        data: "2026-11-30",
        valor: 96.00,
        icone: "fa-utensils"
    },

    {
        descricao: "Reserva de hotel",
        detalhe: "Hospedagem da viagem",
        grupo: "viagem02",
        categoria: "Hospedagem",
        responsavel: "Marcos",
        data: "2026-11-29",
        valor: 320.00,
        icone: "fa-hotel"
    },

    {
        descricao: "Plano de internet",
        detalhe: "Mensalidade",
        grupo: "apartamento",
        categoria: "Serviços",
        responsavel: "Você",
        data: "2026-11-28",
        valor: 99.90,
        icone: "fa-wifi"
    },

    {
        descricao: "Combustível",
        detalhe: "Abastecimento do veículo",
        grupo: "viagem",
        categoria: "Transporte",
        responsavel: "Gustavo",
        data: "2026-11-28",
        valor: 160.00,
        icone: "fa-gas-pump"
    },

    {
        descricao: "Ingressos para passeio",
        detalhe: "Atração turística",
        grupo: "viagem02",
        categoria: "Lazer",
        responsavel: "Júlia",
        data: "2026-11-27",
        valor: 85.00,
        icone: "fa-ticket"
    },

    {
        descricao: "Produtos de limpeza",
        detalhe: "Materiais para casa",
        grupo: "apartamento",
        categoria: "Moradia",
        responsavel: "Marcos",
        data: "2026-11-26",
        valor: 67.40,
        icone: "fa-broom"
    },

    {
        descricao: "Passagens de ônibus",
        detalhe: "Transporte intermunicipal",
        grupo: "viagem",
        categoria: "Transporte",
        responsavel: "Você",
        data: "2026-11-25",
        valor: 128.00,
        icone: "fa-bus"
    },

    {
        descricao: "Jantar em grupo",
        detalhe: "Restaurante",
        grupo: "viagem02",
        categoria: "Alimentação",
        responsavel: "Gustavo",
        data: "2026-11-24",
        valor: 145.80,
        icone: "fa-utensils"
    },

    {
        descricao: "Conta de água",
        detalhe: "Fatura mensal",
        grupo: "apartamento",
        categoria: "Moradia",
        responsavel: "Júlia",
        data: "2026-11-22",
        valor: 78.30,
        icone: "fa-droplet"
    },

    {
        descricao: "Aluguel da hospedagem",
        detalhe: "Casa de temporada",
        grupo: "viagem",
        categoria: "Hospedagem",
        responsavel: "Marcos",
        data: "2026-11-20",
        valor: 450.00,
        icone: "fa-house"
    },

    {
        descricao: "Estacionamento",
        detalhe: "Estacionamento do centro",
        grupo: "viagem02",
        categoria: "Transporte",
        responsavel: "Você",
        data: "2026-11-18",
        valor: 35.00,
        icone: "fa-square-parking"
    },

    {
        descricao: "Compra de farmácia",
        detalhe: "Itens de uso comum",
        grupo: "apartamento",
        categoria: "Outros",
        responsavel: "Gustavo",
        data: "2026-11-15",
        valor: 52.70,
        icone: "fa-pills"
    },

    {
        descricao: "Passeio turístico",
        detalhe: "Atividade durante a viagem",
        grupo: "viagem",
        categoria: "Lazer",
        responsavel: "Júlia",
        data: "2026-11-12",
        valor: 110.00,
        icone: "fa-camera"
    },

    {
        descricao: "Manutenção doméstica",
        detalhe: "Pequenos reparos",
        grupo: "apartamento",
        categoria: "Serviços",
        responsavel: "Marcos",
        data: "2026-11-10",
        valor: 90.00,
        icone: "fa-screwdriver-wrench"
    },

    {
        descricao: "Café da manhã",
        detalhe: "Padaria e cafeteria",
        grupo: "viagem02",
        categoria: "Alimentação",
        responsavel: "Você",
        data: "2026-11-05",
        valor: 48.50,
        icone: "fa-mug-hot"
    },

    {
        descricao: "Lavanderia",
        detalhe: "Serviço de lavagem",
        grupo: "apartamento",
        categoria: "Serviços",
        responsavel: "Júlia",
        data: "2026-10-28",
        valor: 42.00,
        icone: "fa-shirt"
    }

];


// ELEMENTOS DO HTML

const transactionsList = document.getElementById("transactionsList");
const searchInput = document.getElementById("searchTransaction");
const filterGroup = document.getElementById("filterGroup");
const filterCategory = document.getElementById("filterCategory");
const filterPeriod = document.getElementById("filterPeriod");

const totalTransactions = document.getElementById("totalTransactions");
const totalExpenses = document.getElementById("totalExpenses");
const totalGroups = document.getElementById("totalGroups");
const visibleTransactions = document.getElementById("visibleTransactions");
const emptyState = document.getElementById("emptyState");


// NOMES DOS GRUPOS

const nomesGrupos = {
    apartamento: "Apartamento",
    viagem: "Viagem",
    viagem02: "Viagem 02"
};


// FORMATAÇÃO DE VALORES

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


// FORMATAÇÃO DE DATAS

function formatarData(data) {
    const [ano, mes, dia] = data.split("-");
    return `${dia}/${mes}/${ano}`;
}


// ATUALIZA O HISTÓRICO E OS RESUMOS

function atualizarAtividades() {

    const pesquisa = searchInput.value.toLowerCase().trim();
    const grupoSelecionado = filterGroup.value;
    const categoriaSelecionada = filterCategory.value;
    const periodoSelecionado = filterPeriod.value;

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const transacoesFiltradas = transacoes
        .filter(transacao => {

            const correspondePesquisa =
                transacao.descricao.toLowerCase().includes(pesquisa) ||
                transacao.detalhe.toLowerCase().includes(pesquisa) ||
                transacao.responsavel.toLowerCase().includes(pesquisa);

            const correspondeGrupo =
                grupoSelecionado === "todos" ||
                transacao.grupo === grupoSelecionado;

            const correspondeCategoria =
                categoriaSelecionada === "todas" ||
                transacao.categoria === categoriaSelecionada;

            let correspondePeriodo = true;

            if (periodoSelecionado !== "todos") {

                const dataTransacao = new Date(
                    transacao.data + "T00:00:00"
                );

                const limite = new Date(hoje);
                limite.setDate(
                    limite.getDate() - Number(periodoSelecionado) + 1
                );

                correspondePeriodo =
                    dataTransacao >= limite &&
                    dataTransacao <= hoje;
            }

            return correspondePesquisa &&
                   correspondeGrupo &&
                   correspondeCategoria &&
                   correspondePeriodo;
        })
        .sort((a, b) => b.data.localeCompare(a.data));


    // RENDERIZA AS TRANSAÇÕES

    transactionsList.innerHTML = transacoesFiltradas.map(transacao => {

        return `
            <tr>

                <td>
                    <div class="transaction-description">

                        <div class="transaction-icon">
                            <i class="fa-solid ${transacao.icone}"></i>
                        </div>

                        <div>
                            <strong>${transacao.descricao}</strong>
                            <small>${transacao.detalhe}</small>
                        </div>

                    </div>
                </td>

                <td>
                    <span class="group-name">
                        <i class="fa-solid fa-users"></i>
                        ${nomesGrupos[transacao.grupo]}
                    </span>
                </td>

                <td>
                    <span class="category-tag">
                        ${transacao.categoria}
                    </span>
                </td>

                <td>
                    <span class="transaction-person">
                        ${transacao.responsavel}
                    </span>
                </td>

                <td>
                    <span class="transaction-date">
                        ${formatarData(transacao.data)}
                    </span>
                </td>

                <td class="transaction-value">
                    ${formatarMoeda(transacao.valor)}
                </td>

            </tr>
        `;

    }).join("");


    // ESTADO VAZIO

    emptyState.hidden = transacoesFiltradas.length !== 0;


    // ATUALIZA OS RESUMOS

    const somaDespesas = transacoesFiltradas.reduce(
        (total, transacao) => total + transacao.valor,
        0
    );

    const gruposEncontrados = new Set(
        transacoesFiltradas.map(transacao => transacao.grupo)
    );

    totalTransactions.textContent = transacoesFiltradas.length;

    totalExpenses.textContent = formatarMoeda(somaDespesas);

    totalGroups.textContent = gruposEncontrados.size;

    visibleTransactions.textContent =
        `${transacoesFiltradas.length} transações`;

}


// EVENTOS DOS FILTROS

searchInput.addEventListener("input", atualizarAtividades);

filterGroup.addEventListener("change", atualizarAtividades);

filterCategory.addEventListener("change", atualizarAtividades);

filterPeriod.addEventListener("change", atualizarAtividades);


// INICIALIZAÇÃO

atualizarAtividades();
