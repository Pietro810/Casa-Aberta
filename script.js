function cliqueModal(img){
    const janelaModal = document.getElementById('janelaModal');  //Elemento do modal
    const imgModal = document.getElementById('imgModal'); //Elemento de imagem dentro do modal
    const txtModal = document.getElementById('txtModal'); //Elemento de texto dentro do modal
    const btnFechar = document.getElementById('btnFechar'); //Botão para fechar o modal
    janelaModal.classList.remove("escondeJanelaModal"); //Remove a classe que oculta o modal
    janelaModal.classList.add("mostraJanelaModal"); //Adiciona a classe que exibe o modal

    imgModal.src = img.src; 
// Atribui a propriedade 'src' da imagem (img) à imagem modal (imgModal) 

    imgModal.alt = img.alt;
// Copia todas as propriedades do objeto 'img' para o objeto 'imgModal'

    txtModal.innerHTML = img.alt;
// Define o conteúdo HTML do elemento 'txtModal' com o valor de 'img.all'

// Define a função de clique para o botão de fechar (tnFechar)
btnFechar.onclick=function(){ 
    janelaModal.classList.add("escondeJanelaModal") // Adiciona a classe que esconde a janela modal
    janelaModal.classList.remove("mostraJanelaModal") // Remove a classe que mostra a janela modal
}

}