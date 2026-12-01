
/* =====================================
   DADOS DOS GRUPOS
===================================== */

const gruposDetalhes = {

    apartamento: {
        nome: "Apartamento",
        descricao: "Organização das despesas compartilhadas da casa.",
        total: "R$ 430,99",
        periodo: "Novembro, 2026",
        criado: "05/09/2026",
        administrador: "Você",

        participantes: [
            { nome: "Você", funcao: "Administrador" },
            { nome: "Gustavo", funcao: "Integrante" },
            { nome: "Júlia", funcao: "Integrante" },
            { nome: "Marcos", funcao: "Integrante" }
        ],

        despesas: [
            { nome: "Conta de energia", categoria: "Moradia", responsavel: "Você", data: "28/11/2026", valor: "R$ 145,00", icone: "fa-bolt" },
            { nome: "Compras do mercado", categoria: "Alimentação", responsavel: "Gustavo", data: "26/11/2026", valor: "R$ 120,99", icone: "fa-cart-shopping" },
            { nome: "Internet residencial", categoria: "Serviços", responsavel: "Júlia", data: "24/11/2026", valor: "R$ 89,00", icone: "fa-wifi" },
            { nome: "Produtos de limpeza", categoria: "Casa", responsavel: "Marcos", data: "22/11/2026", valor: "R$ 76,00", icone: "fa-broom" }
        ],

        acertos: [
            { pessoa: "Gustavo", valor: "R$ 56,45", status: "A pagar" },
            { pessoa: "Júlia", valor: "R$ 25,45", status: "A receber" },
            { pessoa: "Marcos", valor: "R$ 31,00", status: "A pagar" }
        ]
    },


    viagem: {
        nome: "Viagem",
        descricao: "Acompanhe os gastos e os acertos da viagem entre amigos.",
        total: "R$ 570,48",
        periodo: "Novembro, 2026",
        criado: "12/11/2026",
        administrador: "Você",

        participantes: [
            { nome: "Você", funcao: "Administrador" },
            { nome: "Gustavo", funcao: "Integrante" },
            { nome: "Júlia", funcao: "Integrante" },
            { nome: "Marcos", funcao: "Integrante" }
        ],

        despesas: [
            { nome: "Hospedagem", categoria: "Acomodação", responsavel: "Gustavo", data: "28/11/2026", valor: "R$ 250,00", icone: "fa-hotel" },
            { nome: "Restaurante", categoria: "Alimentação", responsavel: "Júlia", data: "27/11/2026", valor: "R$ 135,48", icone: "fa-utensils" },
            { nome: "Transporte", categoria: "Deslocamento", responsavel: "Você", data: "25/11/2026", valor: "R$ 95,00", icone: "fa-car" },
            { nome: "Passeio turístico", categoria: "Lazer", responsavel: "Marcos", data: "23/11/2026", valor: "R$ 90,00", icone: "fa-camera" }
        ],

        acertos: [
            { pessoa: "Gustavo", valor: "R$ 85,12", status: "A pagar" },
            { pessoa: "Júlia", valor: "R$ 42,50", status: "A receber" },
            { pessoa: "Marcos", valor: "R$ 42,62", status: "A pagar" }
        ]
    },


    viagem02: {
        nome: "Viagem 02",
        descricao: "Controle financeiro das despesas da segunda viagem.",
        total: "R$ 850,00",
        periodo: "Novembro, 2026",
        criado: "18/11/2026",
        administrador: "Você",

        participantes: [
            { nome: "Você", funcao: "Administrador" },
            { nome: "Gustavo", funcao: "Integrante" },
            { nome: "Júlia", funcao: "Integrante" }
        ],

        despesas: [
            { nome: "Reserva de hotel", categoria: "Acomodação", responsavel: "Você", data: "29/11/2026", valor: "R$ 400,00", icone: "fa-hotel" },
            { nome: "Passagens", categoria: "Transporte", responsavel: "Gustavo", data: "27/11/2026", valor: "R$ 280,00", icone: "fa-plane" },
            { nome: "Alimentação", categoria: "Alimentação", responsavel: "Júlia", data: "25/11/2026", valor: "R$ 110,00", icone: "fa-utensils" },
            { nome: "Passeios", categoria: "Lazer", responsavel: "Você", data: "23/11/2026", valor: "R$ 60,00", icone: "fa-camera" }
        ],

        acertos: [
            { pessoa: "Gustavo", valor: "R$ 120,00", status: "A pagar" },
            { pessoa: "Júlia", valor: "R$ 65,00", status: "A receber" }
        ]
    }

};


/* =====================================
   IDENTIFICAR GRUPO SELECIONADO
===================================== */

const parametros = new URLSearchParams(window.location.search);
const grupoId = parametros.get("grupo");

const grupo = gruposDetalhes[grupoId] || gruposDetalhes.viagem;


/* =====================================
   PREENCHER INFORMAÇÕES DO GRUPO
===================================== */

document.title = `ContaComigo | ${grupo.nome}`;

document.getElementById("breadcrumbGroup").textContent = grupo.nome;
document.getElementById("financialGroupName").textContent = grupo.nome;
document.getElementById("groupTitle").textContent = `Bom dia, Usuário!`;

document.getElementById("groupDescription").textContent = grupo.descricao;
document.getElementById("groupTotal").textContent = grupo.total;
document.getElementById("groupPeriod").textContent = grupo.periodo;

document.getElementById("groupCreated").textContent = grupo.criado;
document.getElementById("groupAdmin").textContent = grupo.administrador;
document.getElementById("memberCount").textContent =
    `${grupo.participantes.length} participantes`;

document.getElementById("expenseCount").textContent =
    `${grupo.despesas.length} lançamentos`;


/* =====================================
   EXIBIR DESPESAS
===================================== */

const expenseList = document.getElementById("expenseList");

expenseList.innerHTML = grupo.despesas.map(despesa => `

    <div class="expense-row">

        <div class="expense-icon">
            <i class="fa-solid ${despesa.icone}"></i>
        </div>

        <div class="expense-details">
            <strong>${despesa.nome}</strong>
            <span>${despesa.categoria} · ${despesa.responsavel} · ${despesa.data}</span>
        </div>

        <div class="expense-value">
            <strong>${despesa.valor}</strong>
            <span>Compartilhado</span>
        </div>

    </div>

`).join("");


/* =====================================
   EXIBIR INTEGRANTES
===================================== */

const membersList = document.getElementById("membersList");

membersList.innerHTML = grupo.participantes.map((participante, index) => {

    const iniciais = participante.nome
        .split(" ")
        .map(parte => parte[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();

    return `

        <div class="member-row">

            <div class="member-avatar">
                ${iniciais}
            </div>

            <div class="member-details">
                <strong>${participante.nome}</strong>
                <span>${participante.funcao}</span>
            </div>

            ${index === 0
                ? '<span class="member-role">ADM</span>'
                : ''
            }

        </div>

    `;

}).join("");


/* =====================================
   EXIBIR ACERTO DE CONTAS
===================================== */

const settlementList = document.getElementById("settlementList");

settlementList.innerHTML = grupo.acertos.map(acerto => `

    <div class="settlement-row">

        <div class="settlement-person">
            <i class="fa-solid fa-circle-user"></i>
            <strong>${acerto.pessoa}</strong>
        </div>

        <span class="settlement-amount">
            ${acerto.valor}
        </span>

        <span class="settlement-status ${acerto.status === "A receber" ? "receive" : ""}">
            ${acerto.status}
        </span>

    </div>

`).join("");


/* =====================================
   SITUAÇÃO DO GRUPO
===================================== */

const settlementStatus = document.getElementById("settlementStatus");

settlementStatus.textContent = grupo.acertos.length > 0
    ? "Acertos pendentes"
    : "Tudo acertado";


/* =====================================
   BOTÃO ADICIONAR INTEGRANTE
===================================== */

document.getElementById("addMemberButton").addEventListener("click", () => {

    alert(
        "A funcionalidade de adicionar integrantes estará disponível em uma próxima etapa do protótipo."
    );

});
