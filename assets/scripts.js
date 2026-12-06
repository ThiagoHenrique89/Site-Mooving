// Função para adicionar a classe "active" ao link correspondente à URL atual
function setActiveLink() {
    // Obter todos os links do menu
    const links = document.querySelectorAll('.menu a');
    
    // Remover a classe 'active' de todos os links
    links.forEach(link => {
        link.classList.remove('active');
    });
    
    // Obter o caminho da URL atual
    const currentPath = window.location.pathname;
    
    // Verificar qual link corresponde à URL e adicionar a classe 'active'
    links.forEach(link => {
        if (currentPath.includes(link.getAttribute('href'))) {
            link.classList.add('active');
        }
    });
}

// Executar a função quando a página carregar
window.onload = setActiveLink;

// Executar a função também em caso de navegação dentro da página (caso use navegação por JavaScript, SPA)
window.onpopstate = setActiveLink;


const projetos = document.querySelectorAll('.projetos__item');
const lightbox = document.querySelector('#lightbox');
const lightboxImagem = document.querySelector('.lightbox__imagem');
const fecharLightbox = document.querySelector('.lightbox__fechar');
const lightboxContainer = document.querySelector('.lightbox__container');

let zoomAtivo = false;
let arrastando = false;
let movimentou = false;

let posicaoX = 0;
let posicaoY = 0;

let inicioX = 0;
let inicioY = 0;

const escalaZoom = 5;


// ATUALIZAR POSIÇÃO DA IMAGEM
function atualizarImagem() {
    lightboxImagem.style.transform =
        `translate(${posicaoX}px, ${posicaoY}px) scale(${zoomAtivo ? escalaZoom : 1})`;
}


// ABRIR LIGHTBOX
projetos.forEach(projeto => {

    projeto.addEventListener('click', (e) => {

        const imagemLightbox = projeto.dataset.lightbox;

        // Se não tiver data-lightbox, deixa o link funcionar normalmente
        if (!imagemLightbox) return;

        e.preventDefault();

        lightboxImagem.src = imagemLightbox;

        zoomAtivo = false;
        arrastando = false;
        movimentou = false;

        posicaoX = 0;
        posicaoY = 0;

        atualizarImagem();

        lightboxImagem.classList.remove('zoom', 'arrastando');

        lightbox.classList.add('ativo');

        document.body.style.overflow = 'hidden';

    });

});


// ZOOM
lightboxImagem.addEventListener('click', (e) => {

    if (movimentou) {
        movimentou = false;
        return;
    }

    if (!zoomAtivo) {

        zoomAtivo = true;

        posicaoX = 0;
        posicaoY = 0;

        lightboxImagem.classList.add('zoom');

    } else {

        zoomAtivo = false;

        posicaoX = 0;
        posicaoY = 0;

        lightboxImagem.classList.remove('zoom');

    }

    atualizarImagem();

});


// COMEÇAR ARRASTE
lightboxImagem.addEventListener('mousedown', (e) => {

    if (!zoomAtivo || e.button !== 0) return;

    arrastando = true;
    movimentou = false;

    inicioX = e.clientX - posicaoX;
    inicioY = e.clientY - posicaoY;

    lightboxImagem.classList.add('arrastando');

    e.preventDefault();

});


// MOVIMENTAR IMAGEM
document.addEventListener('mousemove', (e) => {

    if (!arrastando) return;

    const novaX = e.clientX - inicioX;
    const novaY = e.clientY - inicioY;

    if (Math.abs(novaX - posicaoX) > 2 || Math.abs(novaY - posicaoY) > 2) {
        movimentou = true;
    }

    posicaoX = novaX;
    posicaoY = novaY;

    atualizarImagem();

});


// FINALIZAR ARRASTE
document.addEventListener('mouseup', () => {

    if (!arrastando) return;

    arrastando = false;

    lightboxImagem.classList.remove('arrastando');

});


// FECHAR LIGHTBOX
function fechar() {

    lightbox.classList.remove('ativo');

    zoomAtivo = false;
    arrastando = false;
    movimentou = false;

    posicaoX = 0;
    posicaoY = 0;

    atualizarImagem();

    lightboxImagem.classList.remove('zoom', 'arrastando');

    document.body.style.overflow = '';

}


// BOTÃO FECHAR
fecharLightbox.addEventListener('click', fechar);


// CLICAR FORA
lightbox.addEventListener('click', (e) => {

    if (e.target === lightbox || e.target === lightboxContainer) {
        fechar();
    }

});


// ESC
document.addEventListener('keydown', (e) => {

    if (e.key === 'Escape') {
        fechar();
    }

});