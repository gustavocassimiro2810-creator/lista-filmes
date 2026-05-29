
let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let taskCount = document.getElementById("taskCount");
let clearAllBtn = document.getElementById("clearAll");

let count = 0;

// Atualiza o contador
function updateCount() {
    taskCount.innerText = count;
}

// Adicionar filme
addBtn.addEventListener("click", function() {

    if (input.value === "") {
        alert("Digite o nome de um filme!");
        return;
    }

    // Criando item da lista
    let li = document.createElement("li");

    // Nome do filme
    let span = document.createElement("span");
    span.innerText = input.value;

    // Div para os botões
    let buttons = document.createElement("div");
    buttons.classList.add("buttons");

    // Botão Assistido
    let watchBtn = document.createElement("button");
    watchBtn.innerText = "Assistido";
    watchBtn.classList.add("watch-btn");

    watchBtn.addEventListener("click", function() {

        span.classList.toggle("assistido");

        if (span.classList.contains("assistido")) {
            watchBtn.innerText = "Não Assistido";
        } else {
            watchBtn.innerText = "Assistido";
        }

    });

    // Botão Remover
    let removeBtn = document.createElement("button");
    removeBtn.innerText = "Remover";
    removeBtn.classList.add("remove-btn");

    removeBtn.addEventListener("click", function() {
        li.remove();
        count--;
        updateCount();
    });

    // Adicionando elementos
    buttons.appendChild(watchBtn);
    buttons.appendChild(removeBtn);

    li.appendChild(span);
    li.appendChild(buttons);

    taskList.appendChild(li);

    count++;
    updateCount();

    input.value = "";
});

// Limpar tudo
clearAllBtn.addEventListener("click", function() {

    taskList.innerHTML = "";

    count = 0;

    updateCount();

});

