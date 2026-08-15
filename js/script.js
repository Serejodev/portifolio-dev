// Destaca no menu o link da seção que está visível na tela
// (isso é opcional, só um "toque a mais" no site)

const secoes = document.querySelectorAll("section[id]");
const linksNav = document.querySelectorAll("nav a");

function marcarLinkAtivo() {

    let atual = "";

    secoes.forEach((secao) => {

        const topo = secao.offsetTop - 150;

        if (window.scrollY >= topo) {
            atual = secao.getAttribute("id");
        }

    });

    linksNav.forEach((link) => {

        link.classList.remove("ativo");

        if (link.getAttribute("href") === `#${atual}`) {
            link.classList.add("ativo");
        }

    });

}

window.addEventListener("scroll", marcarLinkAtivo);
