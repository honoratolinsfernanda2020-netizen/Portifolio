let contatosIniciais = JSON.parse(localStorage.getItem("contatos")) || [];

if (contatosIniciais.length === 0) {

    let contatosTeste = [
        { nome: "Ana Silva", email: "ana@gmail.com", assunto: "Dúvida", mensagem: "Gostaria de saber mais sobre seus projetos." },
        { nome: "Lucas Santos", email: "lucas@gmail.com", assunto: "Portfólio", mensagem: "Seu portfólio ficou muito interessante!" },
        { nome: "Mariana Costa", email: "mariana@gmail.com", assunto: "Contato", mensagem: "Gostaria de conversar sobre uma oportunidade." },
        { nome: "Pedro Oliveira", email: "pedro@gmail.com", assunto: "Projeto", mensagem: "Gostei bastante do projeto apresentado." },
        { nome: "Julia Ferreira", email: "julia@gmail.com", assunto: "Dúvida", mensagem: "Quais tecnologias você utilizou?" },
        { nome: "Gabriel Lima", email: "gabriel@gmail.com", assunto: "Parceria", mensagem: "Tenho interesse em conhecer seus trabalhos." },
        { nome: "Beatriz Almeida", email: "beatriz@gmail.com", assunto: "Elogio", mensagem: "Parabéns pelo desenvolvimento do site!" },
        { nome: "Rafael Souza", email: "rafael@gmail.com", assunto: "Contato", mensagem: "Gostaria de entrar em contato com você." },
        { nome: "Laura Rodrigues", email: "laura@gmail.com", assunto: "Projeto", mensagem: "Achei seu projeto muito criativo." },
        { nome: "Matheus Gomes", email: "matheus@gmail.com", assunto: "Dúvida", mensagem: "Você pretende desenvolver outros projetos?" },
        { nome: "Isabela Martins", email: "isabela@gmail.com", assunto: "Portfólio", mensagem: "Seu site apresenta muito bem suas habilidades." },
        { nome: "Felipe Ribeiro", email: "felipe@gmail.com", assunto: "Oportunidade", mensagem: "Gostaria de conversar sobre uma oportunidade." },
        { nome: "Camila Barbosa", email: "camila@gmail.com", assunto: "Elogio", mensagem: "Gostei muito da organização do portfólio." },
        { nome: "Bruno Carvalho", email: "bruno@gmail.com", assunto: "Dúvida", mensagem: "Quais linguagens de programação você conhece?" },
        { nome: "Amanda Lopes", email: "amanda@gmail.com", assunto: "Contato", mensagem: "Adorei conhecer seus trabalhos." },
        { nome: "Thiago Fernandes", email: "thiago@gmail.com", assunto: "Projeto", mensagem: "Gostaria de saber mais sobre esse projeto." },
        { nome: "Leticia Mendes", email: "leticia@gmail.com", assunto: "Parceria", mensagem: "Tenho interesse em realizar uma parceria." },
        { nome: "Vinicius Dias", email: "vinicius@gmail.com", assunto: "Portfólio", mensagem: "O visual do site ficou muito bonito." },
        { nome: "Sofia Castro", email: "sofia@gmail.com", assunto: "Dúvida", mensagem: "Como você desenvolveu o formulário?" },
        { nome: "Eduardo Nunes", email: "eduardo@gmail.com", assunto: "Contato", mensagem: "Gostaria de conhecer melhor seus projetos." },
        { nome: "Clara Moreira", email: "clara@gmail.com", assunto: "Elogio", mensagem: "Parabéns pelo seu portfólio!" }
    ];

    localStorage.setItem("contatos", JSON.stringify(contatosTeste));

}

const formulario = document.getElementById("form-contato");

formulario.onsubmit = async function(event) {

    event.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let assunto = document.getElementById("assunto").value.trim();
    let mensagem = document.getElementById("mensagem").value.trim();

    let contatos = JSON.parse(localStorage.getItem("contatos")) || [];

    let emailEnviado = false;

    try {

        let resposta = await fetch(
            "https://formsubmit.co/ajax/honoratolinsfernanda2020@gmail.com",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: nome,
                    email: email,
                    subject: assunto,
                    message: mensagem,
                    _subject: "Nova mensagem do portfólio"
                })
            }
        );

        let resultado = await resposta.json();

        if (resposta.ok && resultado.success) {
            emailEnviado = true;
        }

    } catch (erro) {
        console.log("Erro ao enviar e-mail.");
    }

    contatos.push({
        nome: nome,
        email: email,
        assunto: assunto,
        mensagem: mensagem
    });

    localStorage.setItem("contatos", JSON.stringify(contatos));

    mostrarContatos();

    if (emailEnviado) {
        alert("Mensagem enviada! Obrigada pelo contato.");
    } else {
        alert("A mensagem foi salva no painel, mas o envio por e-mail falhou.");
    }

    formulario.reset();

};

function mostrarContatos() {

    let contatos = JSON.parse(localStorage.getItem("contatos")) || [];
    let lista = document.getElementById("lista-contatos");

    lista.innerHTML = "";

    if (contatos.length === 0) {
        lista.textContent = "Nenhuma mensagem recebida.";
        return;
    }

    contatos.forEach(function(contato, index) {

        let cartao = document.createElement("div");
        cartao.className = "cartao-mensagem";

        let informacoes = document.createElement("p");

        informacoes.textContent =
            "Nome: " + contato.nome +
            " | E-mail: " + contato.email +
            " | Assunto: " + contato.assunto +
            " | Mensagem: " + contato.mensagem;

        cartao.appendChild(informacoes);

        let botaoEditar = document.createElement("button");
        botaoEditar.textContent = "Editar";

        botaoEditar.onclick = function() {
            editarContato(index);
        };

        cartao.appendChild(botaoEditar);

        let botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";

        botaoExcluir.onclick = function() {
            excluirContato(index);
        };

        cartao.appendChild(botaoExcluir);

        lista.appendChild(cartao);

    });

}

function editarContato(index) {

    let contatos = JSON.parse(localStorage.getItem("contatos")) || [];
    let contato = contatos[index];

    let novoNome = prompt("Editar nome:", contato.nome);

    if (novoNome === null) return;

    let novoEmail = prompt("Editar e-mail:", contato.email);

    if (novoEmail === null) return;

    let novoAssunto = prompt("Editar assunto:", contato.assunto);

    if (novoAssunto === null) return;

    let novaMensagem = prompt("Editar mensagem:", contato.mensagem);

    if (novaMensagem === null) return;

    contatos[index] = {
        nome: novoNome,
        email: novoEmail,
        assunto: novoAssunto,
        mensagem: novaMensagem
    };

    localStorage.setItem("contatos", JSON.stringify(contatos));

    mostrarContatos();

    alert("Mensagem editada com sucesso!");

}

function excluirContato(index) {

    let contatos = JSON.parse(localStorage.getItem("contatos")) || [];

    let confirmar = confirm("Tem certeza que deseja excluir esta mensagem?");

    if (!confirmar) return;

    contatos.splice(index, 1);

    localStorage.setItem("contatos", JSON.stringify(contatos));

    mostrarContatos();

    alert("Mensagem excluída!");

}

const botaoAdmin = document.getElementById("abrir-admin");
const painelAdmin = document.getElementById("administracao");

botaoAdmin.onclick = function() {

    let senha = prompt("Digite a senha administrativa:");

    if (senha === "fer123") {

        painelAdmin.style.display = "block";

        mostrarContatos();

    } else {

        alert("Senha incorreta.");

    }

};



