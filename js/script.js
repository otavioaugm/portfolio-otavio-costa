// ========================================
// FORMULÁRIO DE CONTATO
// ========================================

// Seleciona o formulário pelo ID
const formulario = document.getElementById("form-contato");

// Seleciona onde as mensagens serão exibidas
const statusFormulario =
    document.getElementById("status-formulario");


// Evento executado quando o usuário envia o formulário
formulario.addEventListener("submit", function (event) {

    // Impede o envio real e o recarregamento da página
    event.preventDefault();


    // Pega os valores digitados
    const nome =
        document.getElementById("nome").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const mensagem =
        document.getElementById("mensagem").value.trim();


    // Verifica se existe algum campo vazio
    if (
        nome === "" ||
        email === "" ||
        mensagem === ""
    ) {

        statusFormulario.textContent =
            "Preencha todos os campos.";

        statusFormulario.style.color = "red";

        return;
    }


    // Expressão regular simples para validar o e-mail
    const formatoEmail =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    // Verifica se o e-mail está em um formato válido
    if (!formatoEmail.test(email)) {

        statusFormulario.textContent =
            "Digite um endereço de e-mail válido.";

        statusFormulario.style.color = "red";

        return;
    }


    // Simulação do envio
    statusFormulario.textContent =
        "Mensagem enviada com sucesso!";

    statusFormulario.style.color = "green";


    // Limpa os campos após o envio
    formulario.reset();
});


// ========================================
// ALTERAÇÃO ENTRE TEMA CLARO E ESCURO
// ========================================

const botaoTema =
    document.getElementById("botao-tema");


botaoTema.addEventListener("click", function () {

    // Adiciona ou remove a classe tema-escuro
    document.body.classList.toggle("tema-escuro");


    // Modifica o texto do botão
    if (
        document.body.classList.contains("tema-escuro")
    ) {

        botaoTema.textContent =
            "Tema claro";

    } else {

        botaoTema.textContent =
            "Tema escuro";
    }
});