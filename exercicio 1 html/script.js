const form = document.getElementById("formAluno");
const lista = document.getElementById("listaAlunos");

let alunos = JSON.parse(localStorage.getItem("alunos")) || [];

function salvarLocalStorage() {
    localStorage.setItem("alunos", JSON.stringify(alunos));
}

function renderizar() {
    lista.innerHTML = "";

    alunos.forEach(aluno => {
        const div = document.createElement("div");
        div.classList.add("aluno");

        div.innerHTML = `
            <p><strong>${aluno.nome}</strong></p>
            <p>${aluno.matricula}</p>
            <img src="${aluno.foto}" width="100">
        `;

        lista.appendChild(div);
    });
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const matricula = document.getElementById("matricula").value;
    const fotoInput = document.getElementById("foto");

    const reader = new FileReader();

    reader.onload = function() {
        const aluno = {
            nome,
            matricula,
            foto: reader.result
        };

        alunos.push(aluno);
        salvarLocalStorage();
        renderizar();
        form.reset();
    };

    reader.readAsDataURL(fotoInput.files[0]);
});

function limparDados() {
    localStorage.removeItem("alunos");
    alunos = [];
    renderizar();
}

renderizar();