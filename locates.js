// LUGARES QUE VISITAMOS JUNTOS
const nossosLugares = [
    {
        id: "hopi-hari",
        ordem: "1º",
        nome: "Hopi Hari",
        cidade: "Vinhedo - SP",
        descricao: "Você ainda não sabia, mas eu já era completamente apaixonado por ti.",
        embedUrl: "https://maps.google.com/maps?q=Hopi+Hari,+Vinhedo+-+SP&t=&z=14&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "bourbon",
        ordem: "2º",
        nome: "Bourbon Shopping São Paulo",
        cidade: "Perdizes - SP",
        descricao: "Lugar onde nossa história juntos se iniciou.",
        embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.17665776278!2d-46.68392122542345!3d-23.52614776029804!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce57e2bc640173%3A0x781d8851e4b1d41e!2sBourbon%20Shopping%20S%C3%A3o%20Paulo!5e0!3m2!1spt-BR!2sbr!4v1735568696201!5m2!1spt-BR!2sbr"
    },
    {
        id: "parque-villa-lobos",
        ordem: "3º",
        nome: "Parque Villa-Lobos",
        cidade: "Alto de Pinheiros - SP",
        descricao: "Diversos passeios ao ar livre e bons momentos juntos.",
        embedUrl: "https://maps.google.com/maps?q=Parque+Villa-Lobos,+S%C3%A3o+Paulo+-+SP&t=&z=15&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "west-plaza",
        ordem: "4º",
        nome: "Shopping West Plaza",
        cidade: "Água Branca - SP",
        descricao: "Mais um rolê de shopping para a nossa conta, assistimos muitos filmes.",
        embedUrl: "https://maps.google.com/maps?q=Shopping+West+Plaza,+S%C3%A3o+Paulo+-+SP&t=&z=16&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "tiete-plaza",
        ordem: "5º",
        nome: "Tietê Plaza Shopping",
        cidade: "Pirituba - SP",
        descricao: "Passeios, compras e boas conversas.",
        embedUrl: "https://maps.google.com/maps?q=Tiete+Plaza+Shopping,+S%C3%A3o+Paulo+-+SP&t=&z=16&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "avenida-paulista",
        ordem: "6º",
        nome: "Avenida Paulista",
        cidade: "Bela Vista - SP",
        descricao: "Caminhadas, fotos e o clima clássico de SP.",
        embedUrl: "https://maps.google.com/maps?q=Avenida+Paulista,+S%C3%A3o+Paulo+-+SP&t=&z=15&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "japan-house",
        ordem: "7º",
        nome: "Japan House",
        cidade: "Bela Vista - SP",
        descricao: "Imersão cultural, exposições e um dia bem diferente.",
        embedUrl: "https://maps.google.com/maps?q=Japan+House+S%C3%A3o+Paulo&t=&z=17&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "parque-maeda",
        ordem: "8º",
        nome: "Parque Maeda",
        cidade: "Itu - SP",
        descricao: "Um dia inteiro curtindo a natureza e as atrações, nosso primeiro passeio junto com meus pais.",
        embedUrl: "https://maps.google.com/maps?q=Parque+Maeda,+Itu+-+SP&t=&z=14&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "liberdade",
        ordem: "9º",
        nome: "Liberdade",
        cidade: "Liberdade - SP",
        descricao: "Nosso passeio pelo bairro mais icônico de SP, provando comidas típicas.",
        embedUrl: "https://maps.google.com/maps?q=Liberdade,+S%C3%A3o+Paulo+-+SP&t=&z=15&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "mis-experience",
        ordem: "10º",
        nome: "MIS Experience",
        cidade: "Água Branca - SP",
        descricao: "Uma exposição imersiva sobre o Chaves e sua vila.",
        embedUrl: "https://maps.google.com/maps?q=MIS+Experience,+S%C3%A3o+Paulo+-+SP&t=&z=16&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "mis-europa",
        ordem: "11º",
        nome: "MIS - Jardim Europa",
        cidade: "Jardim Europa - SP",
        descricao: "Mais arte, cultura e fotos juntos nos cenários de guerra.",
        embedUrl: "https://maps.google.com/maps?q=MIS+Museu+da+Imagem+e+do+Som+Jardim+Europa,+S%C3%A3o+Paulo&t=&z=16&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "mequi-1000",
        ordem: "12º",
        nome: "Méqui 1000",
        cidade: "Bela Vista - SP",
        descricao: "Aquele lanche clássico na Paulista.",
        embedUrl: "https://maps.google.com/maps?q=Mequi+1000,+Avenida+Paulista,+S%C3%A3o+Paulo&t=&z=17&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "ibirapuera",
        ordem: "13º",
        nome: "Parque Ibirapuera",
        cidade: "Vila Mariana - SP",
        descricao: "Manhã tranquila e mais memórias no coração de SP.",
        embedUrl: "https://maps.google.com/maps?q=Parque+Ibirapuera,+S%C3%A3o+Paulo+-+SP&t=&z=15&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "impulso-park",
        ordem: "14º",
        nome: "Impulso Park",
        cidade: "Barra Funda - SP",
        descricao: "Fomos no nosso aniversário de 2 anos de namoro e se divertimos muito.",
        embedUrl: "https://maps.google.com/maps?q=Impulso+Park,+S%C3%A3o+Paulo+-+SP&t=&z=15&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "praia-grande",
        ordem: "15º",
        nome: "Guarujá",
        cidade: "Litoral Sul - SP",
        descricao: "Sol, mar e momentos especiais na praia.",
        embedUrl: "https://maps.google.com/maps?q=Praia+Grande,+SP&t=&z=13&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "masp",
        ordem: "16º",
        nome: "MASP",
        cidade: "Bela Vista - SP",
        descricao: "Um dos cartões-postais mais marcantes de SP.",
        embedUrl: "https://maps.google.com/maps?q=MASP,+Avenida+Paulista,+S%C3%A3o+Paulo&t=&z=17&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "morumbis",
        ordem: "17º",
        nome: "MorumBIS",
        cidade: "Morumbi - SP",
        descricao: "Dia inesquecível no estádio, marcando nossos 3 anos de história!",
        embedUrl: "https://maps.google.com/maps?q=MorumBIS,+S%C3%A3o+Paulo+-+SP&t=&z=16&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "fazendinha",
        ordem: "18º",
        nome: "Restaurante da Fazenda",
        cidade: "Limão - SP",
        descricao: "Um passeio especial comemoranedo minha contratação no Butantan.",
        embedUrl: "https://maps.google.com/maps?q=Restaurante+da+Fazenda,+Av.+Eng.+Caetano+%C3%81lvares,+1000,+Lim%C3%A3o,+S%C3%A3o+Paulo+-+SP,+02553-044&t=&z=17&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "bario-bar",
        ordem: "19º",
        nome: "Bario Bar",
        cidade: "Pinheiros - SP",
        descricao: "Jogos, diversão e boa comida no dia dos namorados.",
        embedUrl: "https://maps.google.com/maps?q=Bario+Bar,+Rua+Corop%C3%A9,+41,+Pinheiros,+S%C3%A3o+Paulo+-+SP,+05426-010&t=&z=17&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "jota",
        ordem: "20º",
        nome: "Jota Hamburgers",
        cidade: "Bela Vista - SP",
        descricao: "Mais um lugar especial para a nossa lista, jantando hambúrgueres artesanais.",
        embedUrl: "https://maps.google.com/maps?q=Jota+Hamburgers,+Avenida+Paulista,+1483,+Bela+Vista,+S%C3%A3o+Paulo+-+SP,+01310-100&t=&z=17&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "clube-da-picanha",
        ordem: "21º",
        nome: "Clube da Picanha",
        cidade: "Butantã - SP",
        descricao: "Um almoço cheio de melancolia, onde eu estava me despedindo antes de viajar para Pernambuco.",
        embedUrl: "https://maps.google.com/maps?q=Club+da+Picanha,+Av.+Vital+Brasil,+1111,+Butant%C3%A3,+S%C3%A3o+Paulo+-+SP,+05503-001&t=&z=17&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "89c-station",
        ordem: "22º",
        nome: "89°C Station",
        cidade: "Liberdade - SP",
        descricao: "Um café especial para fugir da rotina, jogando conversa fora e provando novos pratos.",
        embedUrl: "https://maps.google.com/maps?q=89C+Coffee+Station,+S%C3%A3o+Paulo+-+SP&t=&z=16&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "shopping-villa-lobos",
        ordem: "23º",
        nome: "Shopping VillaLobos",
        cidade: "Alto de Pinheiros - SP",
        descricao: "Conhecemos mais um shopping, assistindo Vingadores Doomsday.",
        embedUrl: "https://maps.google.com/maps?q=Shopping+VillaLobos,+S%C3%A3o+Paulo+-+SP&t=&z=16&ie=UTF8&iwloc=&output=embed"
    },
    {
        id: "candlelight",
        ordem: "24º",
        nome: "Candlelight - Especial de Natal",
        cidade: "Sumaré - SP",
        descricao: "Uma noite mágica à luz de velas, em um concerto especial de Natal.",
        embedUrl: "https://maps.google.com/maps?q=Unibes+Cultural,+Rua+Oscar+Freire,+2500,+S%C3%A3o+Paulo+-+SP,+05409-012&t=&z=17&ie=UTF8&iwloc=&output=embed"
    }
];