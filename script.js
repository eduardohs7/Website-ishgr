document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    // Alterna a classe 'active' para mostrar/esconder o menu mobile
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        hamburger.classList.toggle("active");
    });
});

document.addEventListener('DOMContentLoaded', () => {
    // 1. Seleciona os elementos da tela
    const inputBusca = document.querySelector('.filtro-busca input');
    const selectTopico = document.querySelector('.filtro-topico select');
    const cardsTrabalho = document.querySelectorAll('.trabalho-card');
    const contadorResultados = document.querySelector('.resultados-count');

    // Função que aplica os filtros
    function filtrarTrabalhos() {
        // Pega o que o usuário digitou e converte para minúsculas
        const termoBusca = inputBusca.value.toLowerCase();
        // Pega a opção escolhida no select
        const topicoEscolhido = selectTopico.value;
        
        let trabalhosVisiveis = 0;

        // 2. Passa por cada card de trabalho na página
        cardsTrabalho.forEach(card => {
            // Extrai os textos do card
            const titulo = card.querySelector('.trabalho-titulo').textContent.toLowerCase();
            const autores = card.querySelector('.trabalho-autores').textContent.toLowerCase();
            const topicoCard = card.querySelector('.topico-badge').textContent;

            // 3. Verifica se bate com a busca e o filtro
            const bateComBusca = titulo.includes(termoBusca) || autores.includes(termoBusca);
            const bateComTopico = (topicoEscolhido === 'Todos os tópicos') || (topicoCard === topicoEscolhido);

            // 4. Mostra ou esconde o card
            if (bateComBusca && bateComTopico) {
                card.style.display = 'flex'; // Mostra o card
                trabalhosVisiveis++;
            } else {
                card.style.display = 'none'; // Esconde o card
            }
        });

        // 5. Atualiza o número no contador
        if (contadorResultados) {
            const numeroFormatado = trabalhosVisiveis < 10 ? `0${trabalhosVisiveis}` : trabalhosVisiveis;
            const textoPlural = trabalhosVisiveis === 1 ? 'trabalho encontrado' : 'trabalhos encontrados';
            contadorResultados.innerHTML = `<strong>${numeroFormatado}</strong> ${textoPlural}`;
        }
    }

    // 6. Fica "ouvindo" as ações do usuário
    if (inputBusca && selectTopico) {
        // Dispara o filtro toda vez que o usuário digitar uma letra
        inputBusca.addEventListener('input', filtrarTrabalhos);
        // Dispara o filtro quando mudar a opção do select
        selectTopico.addEventListener('change', filtrarTrabalhos);
    }
});


// Ação para expandir os cards da Programação
const itemsExpansiveis = document.querySelectorAll('.timeline-item.expandable');

itemsExpansiveis.forEach(item => {
    item.addEventListener('click', () => {
        // Alterna a classe 'open' para abrir ou fechar
        item.classList.toggle('open');
    });
});

// Filtro da página de Atrações
const tabBtns = document.querySelectorAll('.tab-btn');
const atracoesCards = document.querySelectorAll('.atracao-card');

if (tabBtns.length > 0 && atracoesCards.length > 0) {
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove classe ativa de todos os botões e adiciona no clicado
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Pega o filtro selecionado
            const filtro = btn.getAttribute('data-filter');

            // Mostra ou esconde os cards baseado no filtro
            atracoesCards.forEach(card => {
                const categoriaCard = card.getAttribute('data-category');
                
                if (filtro === 'todos' || categoriaCard === filtro) {
                    card.style.display = 'flex'; // ou block, dependendo do CSS base
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/* ==========================================================================
   MODAL DA PÁGINA DE ATRAÇÕES (CORRIGIDO)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const botoesDetalhes = document.querySelectorAll('.btn-detalhes');
    const modalConvidado = document.getElementById('modal-convidado');
    
    if (botoesDetalhes.length > 0 && modalConvidado) {
        const btnFechar = modalConvidado.querySelector('.close-modal');

        botoesDetalhes.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault(); // Impede a tela de piscar ou travar
                
                const card = btn.closest('.atracao-card');
                
                // Extrai os dados
                const nome = card.querySelector('.card-nome').innerText;
                const inst = card.querySelector('.card-inst').innerText;
                const tema = card.querySelector('.card-tema').innerText;
                const bio = card.querySelector('.hidden-bio').innerHTML;
                const tipo = card.querySelector('.card-tipo').innerText;

                // Preenche o modal
                document.getElementById('modal-nome').innerText = nome;
                document.getElementById('modal-inst').innerText = inst;
                document.getElementById('modal-tema').innerText = tema;
                document.getElementById('modal-bio').innerHTML = bio;
                document.getElementById('modal-badge').innerText = tipo;

                // Mostra o modal forçando o layout flex
                modalConvidado.style.display = 'flex';
            });
        });

        if (btnFechar) {
            btnFechar.addEventListener('click', () => {
                modalConvidado.style.display = 'none';
            });
        }

        modalConvidado.addEventListener('click', (e) => {
            if (e.target === modalConvidado) {
                modalConvidado.style.display = 'none';
            }
        });
    }
});
// ==========================================================================
// DESTAQUE AUTOMÁTICO DO LINK ATIVO NA NAVBAR
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtém o nome do ficheiro atual no URL (ex: "contato.html")
    const currentPath = window.location.pathname;
    let pageName = currentPath.split('/').pop(); 
    
    // Se o URL estiver vazio na raiz (ex: www.seusite.com/), assume que é a home
    if (pageName === '') {
        pageName = 'index.html';
    }

    // 2. Seleciona todos os links dentro da navbar
    const navLinks = document.querySelectorAll('.nav-links a');

    // 3. Percorre cada link para verificar se corresponde à página atual
    navLinks.forEach(link => {
        // Primeiro, removemos a classe active de todos por precaução
        link.classList.remove('active');

        const linkHref = link.getAttribute('href');

        // Se o href do link for exatamente igual ao nome da página atual, adicionamos a classe
        if (linkHref === pageName) {
            link.classList.add('active');
        }
    });
});

/* ==========================================================================
   CARROSSEL AUTOMÁTICO DE NOTÍCIAS (HOME)
     */
document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('news-track');
    
    if (track) {
        const slides = Array.from(track.children);
        const nextButton = document.getElementById('news-next');
        const prevButton = document.getElementById('news-prev');
        const dotsNav = document.getElementById('news-dots');
        
        let currentIndex = 0;

        // Cria as bolinhas (dots) dinamicamente com base na qtde de slides
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.dataset.slide = index;
            dotsNav.appendChild(dot);
        });

        const dots = Array.from(dotsNav.children);

        // Função para mover o slide
        const moveToSlide = (index) => {
            track.style.transform = `translateX(-${index * 100}%)`;
            dots.forEach(d => d.classList.remove('active'));
            dots[index].classList.add('active');
            currentIndex = index;
        };

        const nextSlide = () => {
            const nextIndex = (currentIndex + 1) % slides.length;
            moveToSlide(nextIndex);
        };

        const prevSlide = () => {
            const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
            moveToSlide(prevIndex);
        };

        // Ações de clique
        nextButton.addEventListener('click', () => { nextSlide(); resetInterval(); });
        prevButton.addEventListener('click', () => { prevSlide(); resetInterval(); });

        dotsNav.addEventListener('click', (e) => {
            const targetDot = e.target.closest('.dot');
            if (!targetDot) return;
            const index = parseInt(targetDot.dataset.slide);
            moveToSlide(index);
            resetInterval();
        });

        // Passagem automática a cada 5 segundos
        let slideInterval = setInterval(nextSlide, 5000);

        function resetInterval() {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000);
        }
        
        // Pausar o carrossel se o mouse estiver em cima da notícia
        const wrapper = document.querySelector('.carousel-wrapper');
        wrapper.addEventListener('mouseenter', () => clearInterval(slideInterval));
        wrapper.addEventListener('mouseleave', () => {
            slideInterval = setInterval(nextSlide, 5000);
        });
    }
});

/* 
   LIGHTBOX DAS IMAGENS DE NOTÍCIAS (HOME)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const newsImages = document.querySelectorAll('.carousel-slide img');
    const newsLightbox = document.getElementById('news-lightbox');
    
    if (newsImages.length > 0 && newsLightbox) {
        const lbImg = document.getElementById('news-lb-img');
        const lbCaption = document.getElementById('news-lb-caption');
        const btnClose = document.getElementById('news-lb-close');

        // Adiciona o clique em cada imagem do carrossel
        newsImages.forEach(img => {
            img.addEventListener('click', () => {
                lbImg.src = img.src;
                
                // Pega o título da notícia para usar de legenda
                const title = img.parentElement.querySelector('h3').innerText;
                lbCaption.innerText = title;
                
                newsLightbox.style.display = 'flex';
            });
        });

        // Fechar no botão X
        btnClose.addEventListener('click', () => {
            newsLightbox.style.display = 'none';
        });

        // Fechar clicando fora da imagem
        newsLightbox.addEventListener('click', (e) => {
            if (e.target === newsLightbox || e.target.classList.contains('lightbox-content')) {
                newsLightbox.style.display = 'none';
            }
        });
    }
});

/* ==========================================================================
   MODAL DA PÁGINA DE PROGRAMAÇÃO
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const botoesAbrirProg = document.querySelectorAll('.btn-abrir-modal-prog');
    const modalProg = document.getElementById('modal-prog');
    
    if (botoesAbrirProg.length > 0 && modalProg) {
        const btnFecharProg = document.querySelector('.close-modal-prog');

        botoesAbrirProg.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Encontra o card pai daquele botão clicado
                const card = btn.closest('.atividade-card');
                
                // Extrai as informações
                const tipoHTML = card.querySelector('.prog-type').cloneNode(true);
                const horario = card.querySelector('.prog-time').innerText;
                const titulo = card.querySelector('.prog-title').innerText;
                const palestranteHTML = card.querySelector('.data-palestrante').innerHTML;
                const localHTML = card.querySelector('.data-local').innerHTML;

                // Injeta no modal
                document.getElementById('modal-prog-tipo').innerHTML = '';
                document.getElementById('modal-prog-tipo').appendChild(tipoHTML);
                document.getElementById('modal-prog-horario').innerText = horario;
                document.getElementById('modal-prog-titulo').innerText = titulo;
                document.getElementById('modal-prog-palestrante').innerHTML = palestranteHTML;
                document.getElementById('modal-prog-local').innerHTML = localHTML;

                // Abre o modal (o flex aplica o display flex que estava oculto)
                modalProg.style.display = 'flex';
            });
        });

        // Fechar pelo botão X
        btnFecharProg.addEventListener('click', () => {
            modalProg.style.display = 'none';
        });

        // Fechar clicando no fundo escuro fora do modal
        modalProg.addEventListener('click', (e) => {
            if (e.target === modalProg) {
                modalProg.style.display = 'none';
            }
        });
    }
});


/* ==========================================================================
   CARROSSEL DE IMAGENS - PÁGINA SOBRE BELÉM
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const covers = document.querySelectorAll('.turismo-img-cover');
    const lightbox = document.getElementById('turismo-lightbox');
    
    if (covers.length > 0 && lightbox) {
        const lbImg = document.getElementById('lb-img');
        const lbCaption = document.getElementById('lb-caption');
        const btnPrev = document.getElementById('lb-prev');
        const btnNext = document.getElementById('lb-next');
        const btnClose = document.getElementById('lb-close');
        
        let currentGallery = [];
        let currentIndex = 0;

        // Abrir Galeria correspondente
        covers.forEach(cover => {
            cover.addEventListener('click', () => {
                const galleryId = cover.getAttribute('data-gallery-target');
                const galleryContainer = document.getElementById(galleryId);
                
                if (galleryContainer) {
                    const items = galleryContainer.querySelectorAll('.gallery-item');
                    currentGallery = Array.from(items).map(item => ({
                        src: item.getAttribute('data-src'),
                        desc: item.getAttribute('data-desc')
                    }));
                    
                    if (currentGallery.length > 0) {
                        currentIndex = 0;
                        updateLightbox();
                        lightbox.style.display = 'flex';
                    }
                }
            });
        });

        // Atualizar imagem e texto
        function updateLightbox() {
            lbImg.src = currentGallery[currentIndex].src;
            lbCaption.innerHTML = currentGallery[currentIndex].desc;
            
            // Esconder setas se houver só 1 foto
            btnPrev.style.display = currentGallery.length > 1 ? 'flex' : 'none';
            btnNext.style.display = currentGallery.length > 1 ? 'flex' : 'none';
        }

        // Navegação
        btnPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            currentIndex = (currentIndex > 0) ? currentIndex - 1 : currentGallery.length - 1;
            updateLightbox();
        });

        btnNext.addEventListener('click', (e) => {
            e.stopPropagation();
            currentIndex = (currentIndex < currentGallery.length - 1) ? currentIndex + 1 : 0;
            updateLightbox();
        });

        // Fechar
        btnClose.addEventListener('click', () => {
            lightbox.style.display = 'none';
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
                lightbox.style.display = 'none';
            }
        });
    }
});

// 1. Seleciona todos os elementos que começam escondidos
const elementosEscondidos = document.querySelectorAll('.hidden, .hidden-left, .hidden-right, .hidden-scale');

// 2. Cria o observador
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    // Se o elemento entrou na tela (na descida)
    if (entry.isIntersecting) {
      
      // Adiciona as classes de exibição dependendo do tipo de animação
      if (entry.target.classList.contains('hidden')) entry.target.classList.add('show');
      if (entry.target.classList.contains('hidden-left')) entry.target.classList.add('show-side');
      if (entry.target.classList.contains('hidden-right')) entry.target.classList.add('show-side');
      if (entry.target.classList.contains('hidden-scale')) entry.target.classList.add('show-scale');
      
      // >>> O SEGREDO ESTÁ AQUI <<<
      // Remove o elemento do observador. Ele NUNCA MAIS será animado ou escondido.
      observer.unobserve(entry.target); 
    }
  });
}, {
  threshold: 0.15 // Dispara quando 15% do elemento aparece na tela
});

// 3. Ativa o monitoramento
elementosEscondidos.forEach((el) => observer.observe(el));


/* ==========================================================================
   BOTÃO VOLTAR AO TOPO
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const btnTopo = document.getElementById('btn-voltar-topo');

    if (btnTopo) {
        // Mostrar ou esconder o botão conforme a rolagem do ecrã
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                btnTopo.classList.add('mostrar');
            } else {
                btnTopo.classList.remove('mostrar');
            }
        });

        // Ação de subir de forma suave ao clicar
        btnTopo.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});



/* ==========================================================================
   MODAL DE AVISO GENÉRICO (.btn-aviso-modal)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const modalAviso = document.getElementById('modal-aviso');
    const botoesAviso = document.querySelectorAll('.btn-aviso-modal');

    if (!modalAviso || botoesAviso.length === 0) return;

    const btnFecharAviso = modalAviso.querySelector('.close-modal');

    const abrirAviso = () => {
        modalAviso.style.display = 'flex';
        modalAviso.setAttribute('aria-hidden', 'false');
    };

    const fecharAviso = () => {
        modalAviso.style.display = 'none';
        modalAviso.setAttribute('aria-hidden', 'true');
    };

    botoesAviso.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            // Fecha o menu mobile, se estiver aberto
            const menu = document.querySelector('.nav-links.active');
            if (menu) menu.classList.remove('active');
            abrirAviso();
        });
    });

    // Fechar pelo botão X
    if (btnFecharAviso) btnFecharAviso.addEventListener('click', fecharAviso);

    // Fechar clicando no fundo escuro (fora da caixa)
    modalAviso.addEventListener('click', (e) => {
        if (e.target === modalAviso) fecharAviso();
    });

    // Fechar com a tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalAviso.style.display === 'flex') fecharAviso();
    });
});


/* ==========================================================================
   MODAL DE AVISO - SCHEDULE / PROGRAMAÇÃO (.btn-aviso-schedule)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const modalSchedule = document.getElementById('modal-aviso-schedule');
    const botoesSchedule = document.querySelectorAll('.btn-aviso-schedule');

    if (!modalSchedule || botoesSchedule.length === 0) return;

    const btnFecharSchedule = modalSchedule.querySelector('.close-modal');

    const abrirSchedule = () => {
        modalSchedule.style.display = 'flex';
        modalSchedule.setAttribute('aria-hidden', 'false');
    };

    const fecharSchedule = () => {
        modalSchedule.style.display = 'none';
        modalSchedule.setAttribute('aria-hidden', 'true');
    };

    botoesSchedule.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const menu = document.querySelector('.nav-links.active');
            if (menu) menu.classList.remove('active');
            abrirSchedule();
        });
    });

    // Fechar pelo botão X
    if (btnFecharSchedule) btnFecharSchedule.addEventListener('click', fecharSchedule);

    // Fechar clicando no fundo escuro (fora da caixa)
    modalSchedule.addEventListener('click', (e) => {
        if (e.target === modalSchedule) fecharSchedule();
    });

    // Fechar com a tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalSchedule.style.display === 'flex') fecharSchedule();
    });
});


/* ==========================================================================
   MODAL DE AVISO - SUBMISSÃO DE PROPOSTAS (.btn-aviso-submissao)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const modalSubmissao = document.getElementById('modal-aviso-submissao');
    const botoesSubmissao = document.querySelectorAll('.btn-aviso-submissao');

    if (!modalSubmissao || botoesSubmissao.length === 0) return;

    const btnFecharSubmissao = modalSubmissao.querySelector('.close-modal');

    const abrirSubmissao = () => {
        modalSubmissao.style.display = 'flex';
        modalSubmissao.setAttribute('aria-hidden', 'false');
    };

    const fecharSubmissao = () => {
        modalSubmissao.style.display = 'none';
        modalSubmissao.setAttribute('aria-hidden', 'true');
    };

    botoesSubmissao.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            abrirSubmissao();
        });
    });

    if (btnFecharSubmissao) btnFecharSubmissao.addEventListener('click', fecharSubmissao);

    modalSubmissao.addEventListener('click', (e) => {
        if (e.target === modalSubmissao) fecharSubmissao();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalSubmissao.style.display === 'flex') fecharSubmissao();
    });
});


/* ==========================================================================
   GOOGLE ANALYTICS 4 (GA4) — RASTREAMENTO DE CLIQUES IMPORTANTES
   ========================================================================== */
document.addEventListener('click', (e) => {
    if (typeof gtag !== 'function') return;

    const target = e.target.closest('a, button');
    if (!target) return;

    const pageLanguage = document.documentElement.getAttribute('lang') || 'unknown';
    const elementText = (target.innerText || target.textContent || target.getAttribute('aria-label') || '')
        .replace(/\s+/g, ' ')
        .trim();
    const rawHref = target.tagName === 'A' ? (target.getAttribute('href') || '') : '';
    const resolvedHref = target.tagName === 'A' ? (target.href || rawHref) : '';

    // 1. Cliques em links externos (target="_blank" ou domínio diferente do atual)
    if (target.tagName === 'A' && rawHref && !rawHref.startsWith('#') && !rawHref.startsWith('javascript:')) {
        let isExternal = target.getAttribute('target') === '_blank';
        if (!isExternal && /^https?:\/\//i.test(resolvedHref)) {
            try {
                isExternal = new URL(resolvedHref).hostname !== window.location.hostname;
            } catch (_) {
                isExternal = false;
            }
        }

        if (isExternal) {
            gtag('event', 'clique_link_externo', {
                link_url: resolvedHref,
                link_text: elementText,
                page_language: pageLanguage
            });
        }
    }

    // 2. Cliques nos botões principais de ação (.btn-accent, .btn-nav-login e links para o formulário de propostas)
    const isProposalFormLink =
        rawHref.includes('docs.google.com/forms') ||
        rawHref.includes('propostas.html');
    const isCta =
        target.classList.contains('btn-accent') ||
        target.classList.contains('btn-nav-login') ||
        isProposalFormLink;

    if (isCta) {
        gtag('event', 'clique_cta', {
            button_text: elementText,
            destination_url: resolvedHref || rawHref || window.location.href,
            page_language: pageLanguage
        });
    }
});
