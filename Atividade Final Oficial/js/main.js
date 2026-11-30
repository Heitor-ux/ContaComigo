
// MODAL DE NOVA DESPESA

const expenseModal = document.getElementById("expenseModal");
const openExpenseModal = document.getElementById("openExpenseModal");
const closeExpenseModal = document.getElementById("closeExpenseModal");
const cancelExpense = document.getElementById("cancelExpense");
const expenseForm = document.getElementById("expenseForm");

// Abrir modal
openExpenseModal?.addEventListener("click", () => {
    expenseModal.classList.add("active");
});

// Fechar modal
function closeModal() {
    expenseModal.classList.remove("active");
}

closeExpenseModal.addEventListener("click", closeModal);
cancelExpense.addEventListener("click", closeModal);

// Fechar ao clicar fora
expenseModal.addEventListener("click", (event) => {
    if (event.target === expenseModal) {
        closeModal();
    }
});

// Enviar formulário
expenseForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const description = document.getElementById("expenseDescription").value;
    const amount = document.getElementById("expenseAmount").value;
    const group = document.getElementById("expenseGroup").value;
    const category = document.getElementById("expenseCategory").value;
    const date = document.getElementById("expenseDate").value;

    alert(
        "Despesa adicionada com sucesso!\n\n" +
        "Descrição: " + description +
        "\nValor: R$ " + Number(amount).toFixed(2) +
        "\nGrupo: " + group +
        "\nCategoria: " + category +
        "\nData: " + date
    );

    expenseForm.reset();
    closeModal();
});
