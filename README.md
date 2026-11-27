Portfólio Pessoal

Sobre o projeto

Este projeto foi desenvolvido como parte das atividades do curso técnico de Tecnologia da Informação do Senac. O site apresenta minhas habilidades, conhecimentos, projetos e informações de contato.

Ferramenta de automação

Para realizar o envio das mensagens do formulário de contato, foi utilizada a ferramenta FormSubmit.

Escolhi essa ferramenta porque ela permite encaminhar as mensagens preenchidas no site diretamente para um endereço de e-mail, sem precisar desenvolver um sistema próprio de envio ou criar um servidor.

A integração foi feita utilizando JavaScript e a função fetch(), que envia os dados do formulário para o serviço FormSubmit.

Painel administrativo

O site possui um painel administrativo para gerenciar as mensagens recebidas pelo formulário.

Para acessar o painel:

1. Abra o portfólio utilizando o Live Server.
2. Clique no botão “Acesso administrativo”.
3. Digite a senha: fer123.

Teste das funcionalidades CRUD

O painel permite realizar as quatro operações do CRUD:

* Create (Criar): novas mensagens são adicionadas quando alguém preenche e envia o formulário.
* Read (Ler): as mensagens ficam disponíveis para visualização no painel administrativo.
* Update (Atualizar): é possível editar o nome, e-mail, assunto e conteúdo de uma mensagem.
* Delete (Excluir): é possível excluir mensagens que não são mais necessárias.

As mensagens são armazenadas no LocalStorage do navegador em formato JSON. Quando o armazenamento está vazio, o sistema cria automaticamente 20 mensagens fictícias para testar o funcionamento do painel.

Tecnologias utilizadas

* HTML
* CSS
* JavaScript
* LocalStorage
* FormSubmit
* Live Server

Observação

O painel administrativo utiliza uma senha simples para permitir o acesso durante a demonstração do projeto. O armazenamento das mensagens é feito localmente no navegador.