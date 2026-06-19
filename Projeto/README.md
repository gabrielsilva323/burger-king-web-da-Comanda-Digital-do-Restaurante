# Burger King — Sistema de Cardápio Digital

Projeto da disciplina de Programação Web (Sprint / Entrega 03).
Aplicação front-end com quatro telas em **HTML semântico**, **CSS externo**
e **JavaScript** com os fundamentos vistos em aula.

## Estrutura de pastas

```
Projeto/
│
├── index.html          → Tela inicial (escolha: Cliente ou Garçom)
├── cliente.html        → Cardápio do cliente (faz o pedido, SEM login)
├── garcom.html         → Painel do garçom (recebe os pedidos)
├── login.html          → Login do garçom (sem banco de dados)
│
├── css/
│   └── style.css       → Todo o estilo do projeto (CSS externo)
│
├── js/
│   └── script.js       → Todo o JavaScript do projeto
│
├── assets/
│   ├── imagens/        → Fotos dos produtos
│   ├── icones/         → (ícones vêm via CDN Flaticon)
│   └── logos/          → Logotipo
│
└── README.md
```

## Como funciona o fluxo

1. **index.html** — o usuário escolhe entrar como **Cliente** ou como **Garçom**.
2. **cliente.html** — o cliente monta a comanda (sem login), informa o número
   da mesa e clica em **Enviar Pedido**.
3. **login.html** — o garçom entra com **qualquer e-mail e senha** (não há
   banco de dados; é só uma validação de formato).
4. **garcom.html** — mostra os pedidos enviados pelos clientes. O garçom pode
   **atualizar** a lista e **marcar pedidos como entregues**.

> Como não há servidor nem banco de dados, os pedidos passam da tela do cliente
> para a do garçom usando o **localStorage** do navegador (uma "memória" do
> próprio navegador). Para ver os dois lados funcionando juntos, abra
> `cliente.html` e `garcom.html` em duas abas do **mesmo navegador**.

## Como testar rápido

1. Abra `index.html` no navegador.
2. Entre como **Cliente**, adicione itens, informe a mesa e envie o pedido.
3. Volte ao início e entre como **Garçom** (e-mail e senha quaisquer, ex.:
   `teste@teste.com` / `1234`).
4. O pedido enviado aparece no painel do garçom.

## JavaScript — onde está cada conceito

Todo o JavaScript fica em `js/script.js`.

| Conceito                 | Onde aparece |
|--------------------------|--------------|
| **Eventos: click**       | Botões +/− e "Adicionar" (cliente), "Enviar Pedido", "Atualizar" e "Marcar como entregue" (garçom) |
| **Eventos: submit**      | Envio do formulário de login |
| **Eventos: input**       | Limpa o aviso de erro enquanto o garçom digita no login |
| **Manipulação do DOM**   | Monta a comanda e os cartões de pedido, atualiza totais, mostra/esconde o estado vazio e mensagens |
| **Funções**              | `iniciarCliente`, `iniciarLogin`, `iniciarGarcom`, `lerPedidos`, `salvarPedidos`, `mostrarToast`, entre outras |
| **Variáveis**            | `comanda`, `total`, `mesa`, `email`, `senha`, `pedidos`, entre outras |
| **Validação simples**    | Cliente: itens + mesa obrigatórios. Login: campo obrigatório, e-mail válido e senha com mínimo de caracteres |

## Observações

- O CSS está separado em arquivo externo (`css/style.css`) e usa **Flexbox**,
  **Grid Layout** e **responsividade** (media queries).
- Ícones via CDN Flaticon e fonte via Google Fonts — abra com internet para o
  visual completo (o HTML/CSS/JS funcionam mesmo offline).
- Não foram usados frameworks, banco de dados, React, PHP nem APIs.
