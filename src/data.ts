import batman from "./assets/img/batman.png";
import batgirl from "./assets/img/batgirl.png";
import capitao from "./assets/img/capitao.png";
import coisa from "./assets/img/coisa.png";
import deadpool from "./assets/img/deadpool.png";
import drestranho from "./assets/img/drestranho.png";
import elastico from "./assets/img/elastico.png";
import flash from "./assets/img/flash.png";
import homemaranha from "./assets/img/homemaranha.png";
import homemdeferro from "./assets/img/homemdeferro.png";
import hulk from "./assets/img/hulk.png";
import lanterna from "./assets/img/lanterna.png";
import mulhermaravilha from "./assets/img/mulhermaravilha.png";
import invisivel from "./assets/img/invisivel.png";
import pantera from "./assets/img/pantera.png";
import superman from "./assets/img/superman.png";
import thor from "./assets/img/thor.png";
import tocha from "./assets/img/tocha.png";
import visao from "./assets/img/visao.png";
import wolverine from "./assets/img/wolverine.png";

type character = {
  nome: string;
  imagem: string;
  main_color: string;
  second_color: string;
  descricao: string;
};

const personagens: character[] = [
  {
    nome: "Batman",
    descricao:
      "Batman é um vigilante humano, um detetive genial e estrategista brilhante que utiliza sua vasta fortuna e inteligência avançada para criar um arsenal de tecnologia e gadgets de alta qualidade em sua luta contra o crime em Gotham City, inspirando-se na morte traumática de seus pais para se tornar um símbolo da justiça, o Cavaleiro das Trevas.",
    main_color: "#282e3c",
    second_color: "#ffff36",
    imagem: batman,
  },
  {
    nome: "Super Homem",
    descricao:
      "O Superman é um dos super-heróis mais icónicos, conhecido pela sua identidade dupla de super-homem e jornalista comum, Clark Kent. Nascido Kal-El em um planeta alienígena, ele é enviado à Terra ainda criança, onde os raios do sol amarelo lhe conferem habilidades extraordinárias, como voar, superforça, visão de calor e sopro congelante. Além dos seus poderes, a sua personalidade é caracterizada pelo idealismo, justiça e empatia, defendendo os mais fracos e a humanidade em geral.",
    main_color: "#1d4ed8", // azul
    second_color: "#dc2626", // vermelho
    imagem: superman,
  },
  {
    nome: "Batgirl",
    descricao:
      "Batgirl é Bárbara Gordon, uma brilhante especialista em computação e artista marcial que se tornou uma heroína de Gotham City, inicialmente como uma aliada do Batman e, após uma lesão que a tornou paraplégica, como a 'Oráculo', uma central de inteligência forense global. Recuperada, ela voltou a ser a Batgirl, uma figura determinada, forte e uma das protetoras mais queridas de Gotham, conhecida pela sua inteligência, habilidades de hacker e aptidão nas artes marciais.",
    main_color: "#312e81", // roxo escuro
    second_color: "#facc15", // amarelo
    imagem: batgirl,
  },
  {
    nome: "Capitão América",
    descricao:
      "O Capitão América (Steve Rogers) é um super-soldado com força, resistência e agilidade aprimoradas, um mestre estrategista militar e lutador, que usa um escudo circular quase indestrutível e é um símbolo de liberdade e justiça, lutando contra o mal com um forte senso de moralidade e liderança. Ele foi criado durante a Segunda Guerra Mundial como parte de um experimento para criar o soldado perfeito e se tornou um líder, seja para o exército ou para os Vingadores.",
    main_color: "#1d4ed8", // azul
    second_color: "#ef4444", // vermelho
    imagem: capitao,
  },
  {
    nome: "O Coisa",
    descricao:
      "O Coisa, ou Ben Grimm, é um membro do Quarteto Fantástico que possui um corpo rochoso e laranja, resultado da exposição à radiação cósmica durante uma viagem espacial, o que lhe confere força, durabilidade e resistência sobre-humanas. Por baixo de sua aparência imponente, ele tem uma personalidade gentil, um bom humor característico e um coração de ouro, apesar de já ter tido raiva da sua condição e ter culpado Reed Richards por ela no passado. Além de seu físico, Ben é um piloto habilidoso, um engenheiro elétrico formado e um luchador experiente, o que o torna um herói multifacetado.",
    main_color: "#ea580c", // laranja rochoso
    second_color: "#0f172a", // azul escuro (roupa do quarteto)
    imagem: coisa,
  },
  {
    nome: "Deadpool",
    descricao:
      "As principais características do Deadpool incluem um fator de cura que o regenera de ferimentos, habilidades de combate sobre-humanas, e uma personalidade excêntrica e falastrã, marcada pela quebra da quarta parede e um humor ácido. Ele também é um mercenário treinado, possui agilidade e reflexos aprimorados, e um traje característico.",
    main_color: "#b91c1c", // vermelho sangue
    second_color: "#111827", // preto
    imagem: deadpool,
  },
  {
    nome: "Dr. Estranho",
    descricao:
      "O Dr. Estranho é Stephen Vincent Strange, um ex-neurocirurgião brilhante, mas arrogante, que se torna o Mago Supremo da Terra após um acidente que o impede de operar. Ele viaja para Kamar-Taj, onde se torna aprendiz do Ancião, curando suas mãos e dominando as artes místicas. Como protetor do planeta, ele usa magia e artefatos místicos como o Olho de Agamotto e o Manto da Levitação para defender a realidade de ameaças místicas.",
    main_color: "#1e3a8a", // azul místico
    second_color: "#dc2626", // vermelho do manto
    imagem: drestranho,
  },
  {
    nome: "Homem-Elástico",
    descricao:
      "O Homem-Elástico do Quarteto Fantástico é o Senhor Fantástico (Reed Richards), um cientista e explorador cujos poderes lhe permitem esticar, deformar e remodelar seu corpo de maneiras extremas e versáteis. Ele pode se alongar em distâncias incrivelmente longas, se transformar em diferentes formas (como uma bola ou uma rede) e absorver impactos. Essa maleabilidade o torna difícil de conter e útil em diversas situações, como agarrar objetos, alcançar locais altos ou se defender contra ataques.",
    main_color: "#1e40af", // azul quarteto
    second_color: "#0f172a", // preto
    imagem: elastico,
  },
  {
    nome: "Flash",
    descricao:
      "O Flash é um super-herói da DC Comics, conhecido como o 'Velocista Escarlate', que possui supervelocidade, reflexos sobre-humanos e a habilidade de acessar a Força de Aceleração para se conectar a uma dimensão de energia. Existem vários personagens que usaram esse nome, como Barry Allen e Wally West, e ambos são membros fundadores da Liga da Justiça.",
    main_color: "#b91c1c", // vermelho escarlate
    second_color: "#fde047", // dourado
    imagem: flash,
  },
  {
    nome: "Homem-Aranha",
    descricao:
      "O Homem-Aranha, ou Peter Parker, é um super-herói com superforça, agilidade, velocidade, capacidade de escalar paredes e o 'sentido aranha' para prever perigo, obtidos após ser picado por uma aranha radioativa. O jovem cientista usa seu intelecto para criar lançadores de teias e lutar contra o crime, movido por um forte senso de responsabilidade e justiça.",
    main_color: "#b91c1c", // vermelho
    second_color: "#1e3a8a", // azul
    imagem: homemaranha,
  },
  {
    nome: "Homem de Ferro",
    descricao:
      "O Homem de Ferro, ou Tony Stark, é um bilionário inventor e filantropo que cria uma armadura tecnológica avançada para salvar sua vida e depois usá-la como arma contra o crime. Sua inteligência e carisma o tornam um líder dos Vingadores, combinando tecnologia de ponta com um forte senso de responsabilidade.",
    main_color: "#b91c1c", // vermelho metálico
    second_color: "#facc15", // dourado
    imagem: homemdeferro,
  },
  {
    nome: "Hulk",
    descricao:
      "O Hulk é a forma monstruosa e poderosa do cientista Bruce Banner, que se transforma quando fica com raiva. Possui força ilimitada, resistência sobre-humana e capacidade de regeneração, tornando-se um dos heróis mais fortes do universo Marvel, ainda que constantemente em conflito com sua humanidade.",
    main_color: "#22c55e", // verde
    second_color: "#3f3f46", // roxo (calças)
    imagem: hulk,
  },
  {
    nome: "Lanterna-Verde",
    descricao:
      "O Lanterna Verde é o codinome de vários heróis da DC Comics, sendo Hal Jordan o mais conhecido. Membro da Tropa dos Lanternas Verdes, ele empunha um anel de poder alimentado pela força de vontade, capaz de criar construções de energia pura. É um símbolo de coragem e responsabilidade no universo.",
    main_color: "#16a34a", // verde esmeralda
    second_color: "#111827", // preto
    imagem: lanterna,
  },
  {
    nome: "Mulher Maravilha",
    descricao:
      "A Mulher Invisível, ou Sue Storm Richards, é membro do Quarteto Fantástico. Ela pode se tornar invisível e gerar campos de força praticamente indestrutíveis, manipulando-os de forma ofensiva ou defensiva. É uma das heroínas mais poderosas e inteligentes da Marvel, além de ser a líder moral do grupo.",
    main_color: "#1e40af", // azul quarteto
    second_color: "#0f172a", // preto
    imagem: mulhermaravilha,
  },
  {
    nome: "Mulher Invisivel",
    descricao:
      "A Mulher Invisível, ou Sue Storm Richards, é membro do Quarteto Fantástico. Ela pode se tornar invisível e gerar campos de força praticamente indestrutíveis, manipulando-os de forma ofensiva ou defensiva. É uma das heroínas mais poderosas e inteligentes da Marvel, além de ser a líder moral do grupo.",
    main_color: "#1e40af", // azul quarteto
    second_color: "#0f172a", // preto
    imagem: invisivel,
  },
  {
    nome: "Pantera Negra",
    descricao:
      "O Pantera Negra, ou T'Challa, é o rei de Wakanda, uma nação africana tecnologicamente avançada. Com o traje de Pantera feito de vibranium, força aprimorada e habilidades de combate excepcionais, ele protege seu povo e luta ao lado dos Vingadores como símbolo de liderança, honra e inovação.",
    main_color: "#0f172a", // preto
    second_color: "#64748b", // cinza metálico
    imagem: pantera,
  },
  {
    nome: "Tocha Humana",
    descricao:
      "A Tocha Humana, ou Johnny Storm, é membro do Quarteto Fantástico e possui a habilidade de se inflamar, voar e controlar o fogo. Sua personalidade é carismática e impulsiva, sempre trazendo humor ao grupo, mas também coragem inabalável quando necessário.",
    main_color: "#f97316", // laranja/fogo
    second_color: "#1e40af", // azul quarteto
    imagem: tocha,
  },
  {
    nome: "O Visão",
    descricao:
      "O Visão é um sintozoide, um ser artificial com aparência e funções humanas, conhecido por sua superforça, intangibilidade, voo, e a capacidade de absorver energia solar através da joia em sua testa para emitir raios de calor. Criado a partir de tecnologias avançadas, o Visão busca compreender e experimentar a humanidade, tornando-se um membro importante dos Vingadores.",
    main_color: "#047857", // verde
    second_color: "#dc2626", // vermelho
    imagem: visao,
  },
  {
    nome: "Thor",
    descricao:
      "Thor é o deus do trovão da mitologia nórdica e um dos Vingadores mais poderosos. Ele empunha o martelo Mjolnir, que lhe concede a capacidade de controlar raios, voar e canalizar sua força divina. Como príncipe de Asgard, luta pela honra, justiça e proteção dos Nove Reinos.",
    main_color: "#1e3a8a", // azul
    second_color: "#9ca3af", // prata
    imagem: thor,
  },
  {
    nome: "Wolverine",
    descricao:
      "Wolverine, ou Logan, é um mutante com fator de cura acelerado, sentidos aguçados, força aprimorada e garras retráteis de adamantium. Conhecido por sua brutalidade no combate e espírito indomável, é um dos membros mais icônicos dos X-Men, constantemente em conflito com sua natureza selvagem.",
    main_color: "#facc15", // amarelo
    second_color: "#111827", // preto
    imagem: wolverine,
  },
];

export default personagens;
