function mostrarSaudacao() {
  
    var caixa = document.getElementById("saudacao");

    if (caixa === null) {
      return;
    }

    var hora = new Date().getHours();
    var texto;

    if (hora <12) {
      texto = "Buonogiorno";

    }else if (hora <18) {
      texto = "Buon pomeriggio";

    }else{
      texto = "Buonasera";
    }

    caixa.innerHTML = texto + "! Bem vindo à Mario's Pizzeria. Hoje tem forno a lenha aceso!";
}


function mostrarIngredientes(id) {

  var paragrafo = document.getElementById(id);

  if (paragrafo.style.display === "block") {
    paragrafo.style.display = "none";    // se está visível, esconde
  } else {
    paragrafo.style.display = "block";   // se está escondido, mostra
  }
}

function validar() {

  var nome = document.getElementById("nome").value;
  var email = document.getElementById("email").value;
  var mensagem = document.getElementById("mensagem").value;


  if (nome.length < 3) {
    alert("Digite seu nome (mínimo 3 letras).");
    return false;
  }

  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    alert("Digite um e-mail válido.");
    return false;
  }

 if (mensagem.length < 10) {
    alert("Escreva uma mensagem com pelo menos 10 letras.");
    return false;
  }
 
 
  var confirmou = confirm("Deseja enviar a mensagem, " + nome + "?");

  if (confirmou) {
    alert("Obrigado, " + nome + "! Mensagem registrada (simulação: nada foi enviado).");
    document.getElementById("formulario").reset();   // limpa os campos
  }



 
  return false;
}

var carrinho = [];

function adicionarProduto(nome, preco) {

    var produto = {
      nome: nome,
      preco: preco
    };

     carrinho.push(produto);
    atualizarCarrinho();
    alert(nome + "adicionado ao carrinho!");
}   


function atualizarCarrinho() {

  var area = document.getElementById("itensCarrinho");
  var total = 0;
  var conteudo = "";

  for (var i = 0; i < carrinho.length; i++) {

    conteudo += "<p>" + carrinho[i].nome+
              " - R$  " +
              carrinho[i].preco.toFixed(2).replace(".",",") +
              "</p>";

    total = total + carrinho[i].preco;

       }    

    area.innerHTML = conteudo;

  document.getElementById("totalcarrinho").innerHTML = total.toFixed(2).replace(".",",");
}

mostrarSaudacao();

