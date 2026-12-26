function renderizarGaleriaAno(ano) {
    const grid = document.getElementById("galeria-grid");
    if (!grid || !fotosPorAno[ano]) return;

    grid.innerHTML = fotosPorAno[ano].map(foto => `
        <figure class="polaroid">
            <img src="${foto.src}" alt="${foto.data}" loading="lazy" decoding="async">
            <figcaption class="polaroid-data">${foto.data}</figcaption>
        </figure>
    `).join("");
}

function inicializarAbasGaleria() {
    const botoes = document.querySelectorAll(".galeria-tab");
    if (!botoes.length) return;

    botoes.forEach(botao => {
        botao.addEventListener("click", () => {
            botoes.forEach(b => {
                b.classList.remove("ativa");
                b.setAttribute("aria-selected", "false");
            });

            botao.classList.add("ativa");
            botao.setAttribute("aria-selected", "true");
            renderizarGaleriaAno(botao.dataset.ano);
        });
    });

    // Carrega o primeiro ano (2023) ao abrir o site
    renderizarGaleriaAno("2023");
}

inicializarAbasGaleria();

// SEÇÃO HOME — CARTA 3D INTERATIVA
function inicializarCartaHome() {
    const carta = document.getElementById("carta-home");
    if (!carta) return;

    const alternarCarta = () => {
        const estaVirada = carta.classList.toggle("virada");
        carta.setAttribute("aria-pressed", estaVirada);
    };

    carta.addEventListener("click", alternarCarta);
    carta.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            alternarCarta();
        }
    });
}

inicializarCartaHome();

// CONTADOR DE TEMPO JUNTOS
function calcularTempo() {
    const dataInicial = new Date('2023-01-16T00:00:00');
    const agora = new Date();

    let anos = agora.getFullYear() - dataInicial.getFullYear();
    let meses = agora.getMonth() - dataInicial.getMonth();
    let dias = agora.getDate() - dataInicial.getDate();

    if (dias < 0) {
        meses -= 1;
        const ultimoDiaMesAnterior = new Date(agora.getFullYear(), agora.getMonth(), 0).getDate();
        dias += ultimoDiaMesAnterior;
    }

    if (meses < 0) {
        anos -= 1;
        meses += 12;
    }

    const horas = agora.getHours();
    const minutos = agora.getMinutes();
    const segundos = agora.getSeconds();
    const formatar = (n) => String(n).padStart(2, '0');

    document.getElementById('anos').innerHTML = `${anos}<div class="titulo">Anos</div>`;
    document.getElementById('meses').innerHTML = `${meses}<div class="titulo">Meses</div>`;
    document.getElementById('dias').innerHTML = `${dias}<div class="titulo">Dias</div>`;
    document.getElementById('horas').innerHTML = `${formatar(horas)}<div class="titulo">Horas</div>`;
    document.getElementById('minutos').innerHTML = `${formatar(minutos)}<div class="titulo">Minutos</div>`;
    document.getElementById('segundos').innerHTML = `${formatar(segundos)}<div class="titulo">Segundos</div>`;
}

calcularTempo();
setInterval(calcularTempo, 1000);

// NOSSOS LUGARES
function renderizarLugares() {
    const lista = document.getElementById("lugares-lista");
    const iframe = document.getElementById("mapa-lugar");
    if (!lista || !iframe || typeof nossosLugares === "undefined") return;

    const fragment = document.createDocumentFragment();

    nossosLugares.forEach((lugar, idx) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = `lugar-card ${idx === 0 ? "ativo" : ""}`;
        card.innerHTML = `
            <span class="lugar-ordem">${lugar.ordem}</span>
            <strong>${lugar.nome}</strong>
            <small>${lugar.cidade}</small>
            <p>${lugar.descricao}</p>
        `;

        card.addEventListener("click", () => {
            document.querySelectorAll(".lugar-card").forEach(c => c.classList.remove("ativo"));
            card.classList.add("ativo");
            iframe.src = lugar.embedUrl;
        });

        fragment.appendChild(card);
    });

    lista.appendChild(fragment);
    if (nossosLugares.length > 0) {
        iframe.src = nossosLugares[0].embedUrl;
    }
}

renderizarLugares();

// CÁPSULA DO TEMPO
function renderizarCapsula() {
    const abas = document.getElementById("capsula-abas");
    const card = document.getElementById("capsula-card");
    if (!abas || !card || typeof declaracoesAnuais === "undefined") return;

    const LIMITE_CARACTERES = 320;

    const mostrarAno = (idx, expandido = false) => {
        const item = declaracoesAnuais[idx];
        const textoCompleto = item.texto.trim();
        const precisaCortar = textoCompleto.length > LIMITE_CARACTERES;

        document.querySelectorAll(".capsula-aba").forEach((b, i) => {
            b.classList.toggle("ativo", i === idx);
        });

        let textoExibido = textoCompleto;
        if (precisaCortar && !expandido) {
            const corte = textoCompleto.slice(0, LIMITE_CARACTERES);
            textoExibido = corte.slice(0, corte.lastIndexOf(" ")) + "...";
        }

        card.innerHTML = `
            <span class="capsula-data">${item.data}</span>
            <h3>${item.titulo}</h3>
            <p class="capsula-texto">${textoExibido}</p>
            ${precisaCortar ? `
                <button type="button" class="capsula-ler-mais" id="btn-ler-mais">
                    ${expandido ? "Ler menos ▲" : "Ler declaração completa ▼"}
                </button>
            ` : ""}
        `;

        const btn = document.getElementById("btn-ler-mais");
        if (btn) {
            btn.addEventListener("click", () => {
                mostrarAno(idx, !expandido);
            });
        }
    };

    abas.innerHTML = "";
    declaracoesAnuais.forEach((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "capsula-aba";
        btn.textContent = item.ano;
        btn.addEventListener("click", () => mostrarAno(idx, false));
        abas.appendChild(btn);
    });

    if (declaracoesAnuais.length > 0) mostrarAno(0, false);
}

renderizarCapsula();

// LISTA DE SONHOS
function renderizarSonhos() {
    const lista = document.getElementById("sonhos-lista");
    if (!lista || typeof listaSonhos === "undefined") return;

    const CHAVE_STORAGE = "estadoSonhosMS";
    const estadosSalvos = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || {};

    const sonhosComEstado = listaSonhos.map((sonho, idx) => ({
        ...sonho,
        feito: estadosSalvos[idx] !== undefined ? estadosSalvos[idx] : sonho.feito
    }));

    const atualizarInterface = () => {
        lista.innerHTML = sonhosComEstado.map((sonho, idx) => `
            <li class="sonho-item ${sonho.feito ? "feito" : ""}" data-idx="${idx}" role="checkbox" aria-checked="${sonho.feito}" tabindex="0">
                <span class="sonho-check">${sonho.feito ? "✓" : "○"}</span>
                <span>${sonho.texto}</span>
            </li>
        `).join("");

        lista.querySelectorAll(".sonho-item").forEach(item => {
            const alternar = () => {
                const idx = Number(item.dataset.idx);
                sonhosComEstado[idx].feito = !sonhosComEstado[idx].feito;
                estadosSalvos[idx] = sonhosComEstado[idx].feito;
                localStorage.setItem(CHAVE_STORAGE, JSON.stringify(estadosSalvos));
                atualizarInterface();
            };

            item.addEventListener("click", alternar);
            item.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    alternar();
                }
            });
        });
    };

    atualizarInterface();
}

renderizarSonhos();

// QUIZ DO CASAL
let quizIndice = 0;
let quizPontos = 0;

function renderizarQuiz() {
    const box = document.getElementById("quiz-box");
    if (!box || typeof perguntasQuiz === "undefined") return;

    if (quizIndice >= perguntasQuiz.length) {
        box.innerHTML = `
            <h3>Fim do Quiz!</h3>
            <p class="quiz-resultado">Você acertou <strong>${quizPontos} de ${perguntasQuiz.length}</strong> perguntas!</p>
            <button type="button" class="quiz-btn-reiniciar" onclick="reiniciarQuiz()">Jogar novamente</button>
        `;
        return;
    }

    const q = perguntasQuiz[quizIndice];
    box.innerHTML = `
        <span class="quiz-progresso">Pergunta ${quizIndice + 1} de ${perguntasQuiz.length}</span>
        <h3>${q.pergunta}</h3>
        <div class="quiz-opcoes">
            ${q.opcoes.map((op, i) => `
                <button type="button" class="quiz-opcao" onclick="responderQuiz(${i})">${op}</button>
            `).join("")}
        </div>
    `;
}

function responderQuiz(escolha) {
    if (escolha === perguntasQuiz[quizIndice].correta) quizPontos++;
    quizIndice++;
    renderizarQuiz();
}

function reiniciarQuiz() {
    quizIndice = 0;
    quizPontos = 0;
    renderizarQuiz();
}

renderizarQuiz();

// ANIMAÇÕES SUAVES AO ROLAR
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visivel");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll("section").forEach(sec => {
    sec.classList.add("reveal");
    observer.observe(sec);
});

// MENU HAMBÚRGUER
const menuToggle = document.getElementById("menu-toggle");
const menuLista = document.getElementById("menu-lista");

if (menuToggle && menuLista) {
    menuToggle.addEventListener("click", () => {
        const aberto = menuLista.classList.toggle("aberto");
        menuToggle.classList.toggle("ativo", aberto);
        menuToggle.setAttribute("aria-expanded", aberto);
    });

    menuLista.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            menuLista.classList.remove("aberto");
            menuToggle.classList.remove("ativo");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// BARRA DE PROGRESSO DE LEITURA DA PÁGINA
const barraProgresso = document.getElementById("barra-progresso");

if (barraProgresso) {
    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
        const porcentagem = alturaTotal > 0 ? (scrollTop / alturaTotal) * 100 : 0;
        barraProgresso.style.width = `${porcentagem}%`;
    });
}

// SORTEADOR DE MOTIVOS
function inicializarMotivos() {
    const textoEl = document.getElementById("motivo-texto");
    const contadorEl = document.getElementById("motivo-contador");
    const btnSortear = document.getElementById("btn-sortear-motivo");

    if (!textoEl || !contadorEl || !btnSortear || typeof motivos === "undefined" || motivos.length === 0) {
        return;
    }

    let indiceAtual = 0;

    const exibirMotivo = (idx) => {
        textoEl.classList.add("trocando");

        setTimeout(() => {
            textoEl.textContent = `"${motivos[idx]}"`;
            contadorEl.textContent = `Motivo #${idx + 1} de ${motivos.length}`;
            textoEl.classList.remove("trocando");
        }, 200);
    };

    textoEl.textContent = `"${motivos[indiceAtual]}"`;
    contadorEl.textContent = `Motivo #${indiceAtual + 1} de ${motivos.length}`;

    btnSortear.addEventListener("click", () => {
        if (motivos.length === 1) return;

        let novoIndice;
        do {
            novoIndice = Math.floor(Math.random() * motivos.length);
        } while (novoIndice === indiceAtual);

        indiceAtual = novoIndice;
        exibirMotivo(indiceAtual);
    });
}

inicializarMotivos();

// TIMELINE INTERATIVA
function renderizarTimeline() {
    const container = document.getElementById("timeline-container");
    if (!container || typeof marcosTimeline === "undefined") return;

    container.innerHTML = "";

    marcosTimeline.forEach((evento, idx) => {
        const lado = idx % 2 === 0 ? "esquerda" : "direita";

        const item = document.createElement("div");
        item.className = `timeline-item ${lado}`;

        item.innerHTML = `
            <div class="timeline-content" role="button" tabindex="0" aria-expanded="false">
                <div class="timeline-header">
                    <span class="timeline-data">${evento.data}</span>
                    <span class="timeline-seta">▼</span>
                </div>
                <div class="timeline-detalhes">
                    <h3>${evento.titulo}</h3>
                    <p>${evento.descricao}</p>
                </div>
            </div>
        `;

        const card = item.querySelector(".timeline-content");

        const alternarCard = () => {
            const estaAberto = card.classList.toggle("aberto");
            card.setAttribute("aria-expanded", estaAberto);
        };

        card.addEventListener("click", alternarCard);
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                alternarCard();
            }
        });

        container.appendChild(item);
    });
}

renderizarTimeline();