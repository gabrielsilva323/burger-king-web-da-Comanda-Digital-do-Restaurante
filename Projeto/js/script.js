var CHAVE_PEDIDOS = "bk_pedidos";

var SEP_PEDIDO = "\n###PEDIDO###\n"; 
var SEP_CAMPO = "|::|";              
var SEP_ITEM = " ;; ";               



function lerPedidos() {

    var conteudo = localStorage.getItem(CHAVE_PEDIDOS);

    if (conteudo === null || conteudo === "") {
        return [];
    }

    var lista = conteudo.split(SEP_PEDIDO);
    var resultado = [];

    for (var i = 0; i < lista.length; i++) {
        if (lista[i] !== "") {
            resultado.push(lista[i]);
        }
    }

    return resultado;
}



function salvarPedidos(lista) {
    localStorage.setItem(CHAVE_PEDIDOS, lista.join(SEP_PEDIDO));
}




function mostrarToast(texto) {

    var toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = texto;

    document.body.appendChild(toast);

    setTimeout(function () {
        toast.classList.add("show");
    }, 50);

    setTimeout(function () {
        toast.classList.remove("show");
        setTimeout(function () {
            toast.remove();
        }, 300);
    }, 2500);
}



function formatarReais(valor) {
    return "R$ " + valor.toFixed(2);
}



function horaAtual() {
    var agora = new Date();
    var h = String(agora.getHours()).padStart(2, "0");
    var m = String(agora.getMinutes()).padStart(2, "0");
    return h + ":" + m;
}




function iniciarCliente() {

    var listaComanda = document.querySelector("#comanda-lista");

   
    if (listaComanda === null) {
        return;
    }

    
    var contador = document.querySelector(".comanda-count");
    var totalTexto = document.querySelector("#comanda-total-valor");
    var campoMesa = document.querySelector("#mesa");
    var mensagem = document.querySelector("#comanda-message");
    var botaoEnviar = document.querySelector("#enviar-pedido");

    
    var comanda = [];


   
    var cards = document.querySelectorAll(".card");

    cards.forEach(function (card) {

        var botaoMenos = card.querySelector(".qty-minus");
        var botaoMais = card.querySelector(".qty-plus");
        var valorQtd = card.querySelector(".qty-value");
        var botaoAdicionar = card.querySelector(".add-btn");

        var nome = card.querySelector("h2").textContent;

       
        var precoTexto = card.querySelector(".price").textContent;
        var preco = parseFloat(precoTexto.replace("R$", "").replace(",", ".").trim());

        
        botaoMenos.addEventListener("click", function () {
            var q = parseInt(valorQtd.textContent);
            if (q > 1) {
                valorQtd.textContent = q - 1;
            }
        });

        
        botaoMais.addEventListener("click", function () {
            var q = parseInt(valorQtd.textContent);
            valorQtd.textContent = q + 1;
        });

       
        botaoAdicionar.addEventListener("click", function () {
            var qtd = parseInt(valorQtd.textContent);
            adicionarNaComanda(nome, preco, qtd);
            valorQtd.textContent = 1;
            mostrarToast(qtd + "x " + nome + " na comanda!");
        });
    });


    
    function adicionarNaComanda(nome, preco, qtd) {

        var jaExiste = false;

        for (var i = 0; i < comanda.length; i++) {
            if (comanda[i].nome === nome) {
                comanda[i].qtd = comanda[i].qtd + qtd;
                jaExiste = true;
            }
        }

        if (jaExiste === false) {
            comanda.push({ nome: nome, preco: preco, qtd: qtd });
        }

        atualizarComanda();
    }


    
    function atualizarComanda() {

        listaComanda.innerHTML = "";

        var total = 0;
        var totalItens = 0;

        if (comanda.length === 0) {
            listaComanda.innerHTML = "<li class='comanda-vazia'>Nenhum item adicionado ainda.</li>";
        }

        for (var i = 0; i < comanda.length; i++) {

            var item = comanda[i];
            var subtotal = item.preco * item.qtd;

            total = total + subtotal;
            totalItens = totalItens + item.qtd;

            var li = document.createElement("li");
            li.className = "comanda-item";
            li.innerHTML =
                "<span class='comanda-item-nome'>" + item.qtd + "x " + item.nome + "</span>" +
                "<span class='comanda-item-preco'>" + formatarReais(subtotal) + "</span>";

            listaComanda.appendChild(li);
        }

        contador.textContent = totalItens + (totalItens === 1 ? " item" : " itens");
        totalTexto.textContent = formatarReais(total);
    }


    
    botaoEnviar.addEventListener("click", function () {

        mensagem.className = "form-message";
        mensagem.textContent = "";

       
        if (comanda.length === 0) {
            mensagem.classList.add("error");
            mensagem.textContent = "Adicione ao menos um item à comanda.";
            return;
        }

        
        var mesa = campoMesa.value.trim();
        if (mesa === "") {
            mensagem.classList.add("error");
            mensagem.textContent = "Informe o número da mesa.";
            return;
        }

        
        var partesItens = [];
        var total = 0;

        for (var i = 0; i < comanda.length; i++) {
            var item = comanda[i];
            var subtotal = item.preco * item.qtd;
            total = total + subtotal;
            partesItens.push(item.qtd + "x " + item.nome + " - " + formatarReais(subtotal));
        }

        var itensTexto = partesItens.join(SEP_ITEM);

        
        var id = String(Date.now());
        var pedido = [id, horaAtual(), mesa, formatarReais(total), itensTexto].join(SEP_CAMPO);

       
        var pedidos = lerPedidos();
        pedidos.push(pedido);
        salvarPedidos(pedidos);


        comanda = [];
        campoMesa.value = "";
        atualizarComanda();

        mensagem.classList.add("success");
        mensagem.textContent = "Pedido enviado para o garçom! ✅";
        mostrarToast("Pedido da mesa " + mesa + " enviado!");
    });


    
    var botoesCategoria = document.querySelectorAll(".category-bar button");
    var todosCards = document.querySelectorAll(".card");

    botoesCategoria.forEach(function (botao) {
        botao.addEventListener("click", function () {

            
            botoesCategoria.forEach(function (b) {
                b.classList.remove("active");
            });
            botao.classList.add("active");

           
            var categoria = botao.getAttribute("data-categoria");

            
            todosCards.forEach(function (card) {
                var categoriaDoCard = card.getAttribute("data-categoria");
                if (categoria === "todos" || categoriaDoCard === categoria) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });

   
    atualizarComanda();
}




function iniciarLogin() {

    var formulario = document.querySelector("#login-form");

    if (formulario === null) {
        return;
    }

    var campoEmail = document.querySelector("#email");
    var campoSenha = document.querySelector("#senha");
    var caixaEmail = document.querySelector("#email-container");
    var caixaSenha = document.querySelector("#senha-container");
    var mensagem = document.querySelector("#login-message");

    
    function emailValido(valor) {
        var temArroba = valor.indexOf("@") > 0;
        var temPonto = valor.indexOf(".") > valor.indexOf("@");
        return temArroba && temPonto;
    }

    
    campoEmail.addEventListener("input", function () {
        caixaEmail.classList.remove("invalid");
    });

    campoSenha.addEventListener("input", function () {
        caixaSenha.classList.remove("invalid");
    });

  
    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        var email = campoEmail.value.trim();
        var senha = campoSenha.value.trim();

        caixaEmail.classList.remove("invalid");
        caixaSenha.classList.remove("invalid");
        mensagem.className = "form-message";
        mensagem.textContent = "";

       
        if (email === "" || senha === "") {
            mensagem.classList.add("error");
            mensagem.textContent = "Preencha o e-mail e a senha.";
            if (email === "") caixaEmail.classList.add("invalid");
            if (senha === "") caixaSenha.classList.add("invalid");
            return;
        }

        
        if (emailValido(email) === false) {
            mensagem.classList.add("error");
            mensagem.textContent = "Digite um e-mail válido.";
            caixaEmail.classList.add("invalid");
            return;
        }

        
        if (senha.length < 4) {
            mensagem.classList.add("error");
            mensagem.textContent = "A senha deve ter pelo menos 4 caracteres.";
            caixaSenha.classList.add("invalid");
            return;
        }

        
        localStorage.setItem("bk_logado", "sim");

        mensagem.classList.add("success");
        mensagem.textContent = "Login realizado! Abrindo o painel...";

        setTimeout(function () {
            window.location.href = "garcom.html";
        }, 1200);
    });
}



function iniciarGarcom() {

    var grade = document.querySelector("#garcom-grid");

    if (grade === null) {
        return;
    }

   
    if (localStorage.getItem("bk_logado") !== "sim") {
        window.location.href = "login.html";
        return;
    }

    var vazio = document.querySelector("#garcom-empty");
    var contador = document.querySelector("#garcom-count");
    var botaoAtualizar = document.querySelector("#atualizar");
    var botaoSair = document.querySelector("#sair");


    
    function mostrarPedidos() {

        var pedidos = lerPedidos();

        grade.innerHTML = "";
        contador.textContent = "(" + pedidos.length + ")";

        
        if (pedidos.length === 0) {
            vazio.style.display = "flex";
        } else {
            vazio.style.display = "none";
        }

        for (var i = 0; i < pedidos.length; i++) {

            
            var campos = pedidos[i].split(SEP_CAMPO);
            var id = campos[0];
            var hora = campos[1];
            var mesa = campos[2];
            var total = campos[3];
            var itensTexto = campos[4];

            
            var itens = itensTexto.split(SEP_ITEM);
            var linhasItens = "";
            for (var j = 0; j < itens.length; j++) {
                linhasItens = linhasItens + "<li>" + itens[j] + "</li>";
            }

           
            var cartao = document.createElement("article");
            cartao.className = "garcom-card";
            cartao.innerHTML =
                "<div class='garcom-card-top'>" +
                "<span class='garcom-mesa'>Mesa " + mesa + "</span>" +
                "<span class='garcom-hora'>" + hora + "</span>" +
                "</div>" +
                "<ul class='garcom-itens'>" + linhasItens + "</ul>" +
                "<div class='garcom-card-total'><span>Total</span><strong>" + total + "</strong></div>" +
                "<button class='garcom-pronto' data-id='" + id + "'>" +
                "<i class='fi fi-br-check'></i> Marcar como entregue</button>";

            grade.appendChild(cartao);
        }

        
        var botoesPronto = document.querySelectorAll(".garcom-pronto");
        botoesPronto.forEach(function (botao) {
            botao.addEventListener("click", function () {
                removerPedido(botao.getAttribute("data-id"));
            });
        });
    }


    
    function removerPedido(id) {

        var pedidos = lerPedidos();
        var restantes = [];

        for (var i = 0; i < pedidos.length; i++) {
            var idDoPedido = pedidos[i].split(SEP_CAMPO)[0];
            if (idDoPedido !== id) {
                restantes.push(pedidos[i]);
            }
        }

        salvarPedidos(restantes);
        mostrarPedidos();
        mostrarToast("Pedido marcado como entregue.");
    }


    
    botaoAtualizar.addEventListener("click", function () {
        mostrarPedidos();
        mostrarToast("Lista atualizada.");
    });

    
    botaoSair.addEventListener("click", function () {
        localStorage.removeItem("bk_logado");
    });

   
    window.addEventListener("storage", function () {
        mostrarPedidos();
    });

   
    setInterval(mostrarPedidos, 3000);

    
    mostrarPedidos();
}



document.addEventListener("DOMContentLoaded", function () {
    iniciarCliente();
    iniciarLogin();
    iniciarGarcom();
});
