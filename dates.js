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
        descricao: "Entre muitos dias alegres, vencemos mais um ano e3 suas dificuldades para estarmos juntinhos."
    },
    {
        data: "19 de Dezembro de 2026",
        titulo: "Nossa primeira visita a uma casa",
        descricao: "A primeira vez que entramos em uma casa não só para olhar, mas para escolher onde vamos escrever nossa história juntos."
    },
    {
        data: "16 de Janeiro de 2027",
        titulo: "4 Anos juntos",
        descricao: "Intensificamos a busca pela nosso cantinho, e seguimos rumo ao casamento!"
    }
];

function renderizarTimeline() {
    const container = document.getElementById("timeline-container");
    if (!container || typeof marcosTimeline === "undefined") return;

    const fragment = document.createDocumentFragment();

    marcosTimeline.forEach((marco, idx) => {
        const item = document.createElement("div");
        const lado = idx % 2 === 0 ? "esquerda" : "direita";
        item.className = `timeline-item ${lado}`;

        item.innerHTML = `
            <div class="timeline-content">
                <span class="timeline-data">${marco.data}</span>
                <h3>${marco.titulo}</h3>
                <p>${marco.descricao}</p>
            </div>
        `;

        fragment.appendChild(item);
    });

    container.appendChild(fragment);
}

renderizarTimeline();