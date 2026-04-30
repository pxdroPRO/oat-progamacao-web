const form = document.getElementById("formDoc");
const lista = document.getElementById("listaDocs");

let docs = JSON.parse(localStorage.getItem("docs")) || [];

function salvar() {
    localStorage.setItem("docs", JSON.stringify(docs));
}

function renderizar() {
    lista.innerHTML = "";

    docs.forEach(doc => {
        const div = document.createElement("div");
        div.classList.add("doc");

        let conteudo = "";

        if (doc.tipo.includes("image")) {
            conteudo = `<img src="${doc.arquivo}" width="150">`;
        } else if (doc.tipo.includes("pdf")) {
            conteudo = `<iframe src="${doc.arquivo}" width="200" height="200"></iframe>`;
        }

        div.innerHTML = `
            <h3>${doc.titulo}</h3>
            <p>${doc.descricao}</p>
            ${conteudo}
        `;

        lista.appendChild(div);
    });
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const descricao = document.getElementById("descricao").value;
    const arquivoInput = document.getElementById("arquivo");

    const file = arquivoInput.files[0];
    const reader = new FileReader();

    reader.onload = function() {
        docs.push({
            titulo,
            descricao,
            arquivo: reader.result,
            tipo: file.type
        });

        salvar();
        renderizar();
        form.reset();
    };

    reader.readAsDataURL(file);
});

renderizar();