    const botao = document.getElementById('btn-letra');
    const conteudoLetra = document.getElementById('letraCompleta');

    // Quando o colapso do Bootstrap começar a mostrar o conteúdo...
    conteudoLetra.addEventListener('show.bs.collapse', function () {
        botao.style.display = 'none'; // O botão some completamente
    });