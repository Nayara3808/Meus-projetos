
document.addEventListener("DOMContentLoaded", () => {


    const slides = document.querySelectorAll(".slide");

  
    if (slides.length === 0) {
        return;
    }


    let slideAtual = 0;

 
    function trocarSlide() {


        slides[slideAtual].classList.remove("ativo");

      
        slideAtual++;

        if (slideAtual >= slides.length) {
            slideAtual = 0;
        }

        // Ativa o novo slide
        slides[slideAtual].classList.add("ativo");
    }

   
    setInterval(trocarSlide, 3000);

});


let carrinho = [];


function adicionarCarrinho(nome, preco) {

    carrinho.push({
        nome: nome,
        preco: preco
    });
 
    atualizarCarrinho();

   
    alert(nome + " adicionado ao carrinho!");
}



function atualizarCarrinho() {

    
    const listaCarrinho =
        document.getElementById("lista-carrinho");

    const total =
        document.getElementById("total");

    
    if (!listaCarrinho || !total) {
        return;
    }


    listaCarrinho.innerHTML = "";

    let valorTotal = 0;

    carrinho.forEach(produto => {

  
        const item =
            document.createElement("li");

        item.textContent =
            produto.nome +
            " - R$ " +
            produto.preco.toFixed(2);

    
        listaCarrinho.appendChild(item);

       
        valorTotal += produto.preco;
    });

    total.textContent =
        "R$ " + valorTotal.toFixed(2);
}



function finalizarCompra() {

    if (carrinho.length === 0) {

        alert(
            "Seu carrinho está vazio!"
        );

        return;
    }

    alert(
        "Compra realizada com sucesso! 🌹"
    );

  
    carrinho = [];

    atualizarCarrinho();
}



document.addEventListener("DOMContentLoaded", () => {

    const formulario =
        document.getElementById("form-cadastro");

    if (!formulario) {
        return;
    }

    formulario.addEventListener("submit", (evento) => {

        evento.preventDefault();

        alert(
            "Cadastro realizado com sucesso! 🌹"
        );

        formulario.reset();
    });

});