
// =====================================
// DADOS DOS GRUPOS
// =====================================

const grupos = [
    {
        id: "apartamento",
        nome: "Apartamento",
        total: "R$ 430,99",
        participantes: 4,
        pendentes: 2
    },

    {
        id: "viagem",
        nome: "Viagem",
        total: "R$ 570,48",
        participantes: 4,
        pendentes: 2
    },

    {
        id: "viagem02",
        nome: "Viagem 02",
        total: "R$ 850,00",
        participantes: 3,
        pendentes: 1
    }
];


// =====================================
// EXIBIR CARTÕES DOS GRUPOS
// =====================================

const groupsContainer = document.getElementById("groupsContainer");

groupsContainer.innerHTML = grupos.map(grupo => `

    <article class="group-list-card">

        <div>

            <div class="group-list-top">

                <h2>${grupo.nome}</h2>

                <span class="group-active">
                    Ativo
                </span>

            </div>


            <div class="group-list-total">

                <strong>${grupo.total}</strong>

                <span>
                    Total de despesas compartilhadas
                </span>

            </div>

        </div>


        <div>

            <div class="group-list-footer">

                <div class="group-list-info">

                    <span>Participantes</span>

                    <strong>
                        ${grupo.participantes} pessoas
                    </strong>

                </div>


                <div class="group-list-info">

                    <span>Despesas pendentes</span>

                    <strong>
                        ${grupo.pendentes}
                    </strong>

                </div>

            </div>


            <div class="group-access">

                <a href="grupo.html?grupo=${grupo.id}">
                    Acessar grupo →
                </a>

            </div>

        </div>

    </article>

`).join("");


// =====================================
// BOTÃO NOVO GRUPO
// =====================================

const newGroupButton = document.getElementById("newGroupButton");

newGroupButton.addEventListener("click", () => {

    alert(
        "A criação de novos grupos estará disponível em uma próxima etapa do protótipo."
    );

});

