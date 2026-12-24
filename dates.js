const marcosTimeline = [
    {
        data: "31 de Dezembro de 2022",
        titulo: "A primeira declaração",
        descricao: "O textinho escrito no fim de ano que marcou o início de tudo e arrancou as suas primeiras lágrimas."
    },
    {
        data: "13 de Janeiro de 2023",
        titulo: "O primeiro beijo",
        descricao: "O beijo que transformou o nervosismo em paz e me fez ter certeza de que eu queria estar ao seu lado."
    },
    {
        data: "16 de Janeiro de 2023",
        titulo: "O início do nosso namoro",
        descricao: 'O dia em que nossas vidas mudaram oficialmente, o dia em que pedi em namoro e assistimos "Gato de Botas 2".'
    },
    {
        data: "16 de Janeiro de 2024",
        titulo: "1 Ano juntos",
        descricao: "Nosso primeiro ano completo juntos, colecionando risadas, memórias e descobrindo um ao outro."
    },
    {
        data: "16 de Janeiro de 2025",
        titulo: "2 Anos juntos",
        descricao: "Mais um ciclo vencido juntos, com o site no ar para eternizar nossa história."
    },
    {
        data: "16 de Janeiro de 2026",
        titulo: "3 Anos juntos",
        descricao: "Entre muitos dias alegres, vencemos mais um ano e suas dificuldades para estarmos juntinhos."
    },
    {
        data: "19 de Dezembro de 2026",
        titulo: "Nossa primeira visita a uma casa",
        descricao: "A primeira vez que entramos em uma casa não só para olhar, mas para escolher onde vamos escrever nossa história juntos."
    },
    {
        data: "16 de Janeiro de 2027",
        titulo: "4 Anos juntos",
        descricao: "Intensificamos a busca pelo nosso cantinho, e seguimos rumo ao casamento!"
    }
];

// ==========================================
// TIMELINE INTERATIVA (CLICAR PARA REVELAR)
// ==========================================
function renderizarTimeline() {
    const container = document.getElementById("timeline-container");
    if (!container || typeof timelineEventos === "undefined") return;

    container.innerHTML = "";

    timelineEventos.forEach((evento, idx) => {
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