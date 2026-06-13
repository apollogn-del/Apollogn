import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, BookOpen, Sparkles, MessageCircle, ArrowRight, User as UserIcon, LogOut, Mail, Lock, UserPlus, Users, Home, Search, Send, Quote, ChevronDown, ChevronUp, Camera, Eye, EyeOff, AlertCircle, HelpCircle, MessageSquare, Bookmark, Share2, Settings, X, Plus, Crown, Bell, Clock } from 'lucide-react';
import { Verse, HealingJourney, AIChatMessage, User, Prayer, CommunityPost, ThemedVerse, Comment, QuizQuestion, FavoriteVerse, JourneyProgress, Devotional, UserDevotional, BibleStudyGroup, FavoriteDevotional, BibleStudyLesson, WordOfTheDay, DirectMessage, Conversation, AppNotification } from './types';
import { getDailyVerse, getCounselingResponse, getVersesByTheme } from './services/geminiService';
import { AdminDashboard } from './components/AdminDashboard';
import Markdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { formatDistanceToNow, format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const JOURNEYS: HealingJourney[] = [
  { 
    id: '1', 
    title: 'Curando o Coração Ferido', 
    description: 'Encontre paz após decepções sentimentais.', 
    category: 'perdao', 
    icon: 'Heart',
    steps: [
      { id: '1-1', title: 'Aceitando a Dor', content: 'O primeiro passo para a cura é reconhecer que dói. Não esconda seus sentimentos de Deus. Fale com Ele sobre sua tristeza, Ele é o Consolador.', verse: { text: 'Perto está o Senhor dos que têm o coração quebrantado e salva os de espírito oprimido.', reference: 'Salmos 34:18' } },
      { id: '1-2', title: 'O Poder do Perdão', content: 'Perdoar não é esquecer, é decidir que a dor do passado não controlará seu futuro. O perdão é uma chave que liberta você da prisão da mágoa.', verse: { text: 'Sejam bondosos e compassivos uns para com os outros, perdoando-se mutuamente, assim como Deus os perdoou em Cristo.', reference: 'Efésios 4:32' } },
      { id: '1-3', title: 'Recomeçando com Esperança', content: 'Deus tem planos de paz para você. O fim de um capítulo não é o fim do livro. Confie que Ele está escrevendo uma nova história em sua vida.', verse: { text: 'Porque sou eu que conheço os planos que tenho para vocês, diz o Senhor, planos de fazê-los prosperar e não de causar dano, planos de dar a vocês esperança e um futuro.', reference: 'Jeremias 29:11' } }
    ]
  },
  { 
    id: '2', 
    title: 'Vencendo a Ansiedade', 
    description: 'Descanse nos braços do Pai em tempos de incerteza.', 
    category: 'ansiedade', 
    icon: 'Sparkles',
    steps: [
      { id: '2-1', title: 'Entregando as Preocupações', content: 'A ansiedade tenta nos fazer carregar o peso do amanhã hoje. Entregue cada preocupação a Deus em oração e confie no Seu cuidado.', verse: { text: 'Lancem sobre ele toda a sua ansiedade, porque ele tem cuidado de vocês.', reference: '1 Pedro 5:7' } },
      { id: '2-2', title: 'A Paz que Excede o Entendimento', content: 'Quando oramos com gratidão, a paz de Deus, que não conseguimos explicar, guarda nosso coração e nossa mente em Cristo Jesus.', verse: { text: 'E a paz de Deus, que excede todo o entendimento, guardará os seus corações e as suas mentes em Cristo Jesus.', reference: 'Filipenses 4:7' } },
      { id: '2-3', title: 'Um Dia de Cada Vez', content: 'Não se preocupe com o que pode acontecer amanhã. Deus proverá a força e a graça que você precisa para cada momento presente.', verse: { text: 'Portanto, não se preocupem com o amanhã, pois o amanhã trará as suas próprias preocupações. Basta a cada dia o seu próprio mal.', reference: 'Mateus 6:34' } }
    ]
  },
  { 
    id: '3', 
    title: 'Sua Identidade em Cristo', 
    description: 'Descubra como Deus te vê e cure sua autoestima.', 
    category: 'autoestima', 
    icon: 'BookOpen',
    steps: [
      { id: '3-1', title: 'Obra-Prima de Deus', content: 'Você não é um acidente ou um erro. Você foi planejado por Deus e criado com um propósito único e especial.', verse: { text: 'Pois somos feitura dele, criados em Cristo Jesus para boas obras, as quais Deus antes preparou para que andássemos nelas.', reference: 'Efésios 2:10' } },
      { id: '3-2', title: 'Amada Incondicionalmente', content: 'O amor de Deus por você é eterno e não depende do seu desempenho. Ele te ama simplesmente porque você é filha dEle.', verse: { text: 'Com amor eterno eu a amei; com amor leal a atraí.', reference: 'Jeremias 31:3' } },
      { id: '3-3', title: 'Nova Criatura', content: 'Seu passado, seus erros e o que os outros dizem não te definem. Em Cristo, você é uma nova pessoa, com um novo começo.', verse: { text: 'Portanto, se alguém está em Cristo, é nova criação; as coisas antigas já passaram, eis que tudo se fez novo!', reference: '2 Coríntios 5:17' } }
    ]
  },
  { 
    id: '4', 
    title: 'O Poder do Perdão', 
    description: 'Liberte-se do peso do passado através da graça.', 
    category: 'perdao', 
    icon: 'MessageCircle',
    is_premium: true,
    steps: [
      { id: '4-1', title: 'Entendendo a Graça', content: 'Fomos perdoados de uma dívida que jamais poderíamos pagar. Essa graça nos capacita a estender o perdão àqueles que nos feriram.', verse: { text: 'Suportem-se uns aos outros e perdoem as queixas que tiverem uns contra os outros. Perdoem como o Senhor lhes perdoou.', reference: 'Colossenses 3:13' } },
      { id: '4-2', title: 'Limpando o Coração', content: 'A mágoa é um veneno para a alma. Decidir perdoar é escolher a saúde emocional e espiritual, deixando para trás o que te prende.', verse: { text: 'Livrem-se de toda amargura, indignação e ira, gritaria e calúnia, bem como de toda maldade.', reference: 'Efésios 4:31' } },
      { id: '4-3', title: 'Vivendo em Liberdade', content: 'O perdão não é um sentimento, é uma decisão que traz liberdade. Quando você perdoa, você abre a porta para a cura completa de Deus.', verse: { text: 'Ora, o Senhor é o Espírito e, onde está o Espírito do Senhor, ali há liberdade.', reference: '2 Coríntios 3:17' } }
    ]
  },
  { 
    id: '5', 
    title: 'Aumentando sua Fé', 
    description: 'Fortaleça sua confiança em Deus através da Sua Palavra.', 
    category: 'esperanca', 
    icon: 'Sparkles',
    steps: [
      { id: '5-1', title: 'A Fé vem pelo Ouvir', content: 'A fé não é algo que fabricamos sozinhos, ela cresce à medida que nos alimentamos da Palavra de Deus. Quanto mais você medita na Bíblia, mais sua confiança nEle aumenta.', verse: { text: 'Consequentemente, a fé vem por ouvir a mensagem, e a mensagem é ouvida mediante a palavra de Cristo.', reference: 'Romanos 10:17' } },
      { id: '5-2', title: 'Confiando no Invisível', content: 'Ter fé é confiar que Deus está agindo mesmo quando não vemos nada acontecendo. É a certeza de que as promessas dEle são reais e se cumprirão no tempo certo.', verse: { text: 'Ora, a fé é a certeza daquilo que esperamos e a prova das coisas que não vemos.', reference: 'Hebreus 11:1' } },
      { id: '5-3', title: 'Fé em Meio às Provas', content: 'As dificuldades não servem para destruir sua fé, mas para prová-la e fortalecê-la. Como o ouro é refinado no fogo, sua fé se torna mais preciosa através da perseverança.', verse: { text: 'Assim, a fé que vocês têm, muito mais preciosa que o ouro que perece, mesmo que refinado pelo fogo, é provada para que resulte em louvor, glória e honra, quando Jesus Cristo for revelado.', reference: '1 Pedro 1:7' } },
      { id: '5-4', title: 'O Poder da Pequena Fé', content: 'Você não precisa de uma fé gigante para ver Deus agir. Jesus disse que se tivermos fé do tamanho de uma semente de mostarda, podemos mover montanhas. Comece com o que você tem hoje.', verse: { text: 'Ele respondeu: "Porque a fé que vocês têm é pequena. Eu lhes asseguro que se vocês tiverem fé do tamanho de uma semente de mostarda, poderão dizer a este monte: \'Vá daqui para lá\', e ele irá. Nada lhes será impossível".', reference: 'Mateus 17:20' } }
    ]
  },
  { 
    id: '6', 
    title: 'Superando o Luto', 
    description: 'Encontre consolo e esperança após a perda de um ente querido.', 
    category: 'luto', 
    icon: 'Heart',
    steps: [
      { id: '6-1', title: 'Entregando a Saudade', content: 'O luto é uma caminhada difícil, mas você não precisa percorrê-la sozinha. Entregue sua saudade e sua dor ao Senhor, Ele entende o seu choro e está pronto para te abraçar.', verse: { text: 'Bem-aventurados os que choram, pois serão consolados.', reference: 'Mateus 5:4' } },
      { id: '6-2', title: 'Encontrando Consolo na Palavra', content: 'Em meio ao vazio da perda, a Palavra de Deus é o bálsamo que traz paz. Ele promete estar perto daqueles que sofrem e restaurar as forças de quem está abatido.', verse: { text: 'O Senhor está perto dos que têm o coração quebrantado e salva os de espírito abatido.', reference: 'Salmos 34:18' } },
      { id: '6-3', title: 'A Esperança da Eternidade', content: 'Nossa esperança não termina nesta vida. Em Cristo, temos a promessa de um reencontro e de um lugar onde não haverá mais dor, nem choro, nem separação.', verse: { text: 'Ele enxugará dos seus olhos toda lágrima. Não haverá mais morte, nem tristeza, nem choro, nem dor.', reference: 'Apocalipse 21:4' } }
    ]
  },
  { 
    id: '7', 
    title: 'Cuidando da Alma', 
    description: 'Nutra sua paz interior e fortaleça sua conexão com o Divino.', 
    category: 'paz', 
    icon: 'Sparkles',
    steps: [
      { 
        id: '7-1', 
        title: 'O Convite ao Descanso', 
        content: 'Jesus nos convida a entregar nossos fardos e encontrar descanso real para nossas almas. A paz começa quando paramos de tentar carregar tudo sozinhos.', 
        verse: { text: 'Venham a mim, todos os que estão cansados e sobrecarregados, e eu darei descanso a vocês.', reference: 'Mateus 11:28' } 
      },
      { 
        id: '7-2', 
        title: 'A Presença que Acalma', 
        content: 'Mesmo em meio às tempestades da vida, a presença de Deus traz uma paz que o mundo não pode dar nem tirar. Cultive o silêncio para ouvir a voz do Pai.', 
        verse: { text: 'Aquietai-vos e sabei que eu sou Deus.', reference: 'Salmos 46:10' } 
      },
      { 
        id: '7-3', 
        title: 'Conexão Constante', 
        content: 'Nossa alma floresce quando permanece conectada à Videira Verdadeira. Busque a Deus não apenas nos momentos de crise, mas em cada detalhe do seu dia.', 
        verse: { text: 'Eu sou a videira; vocês são os ramos. Se alguém permanecer em mim e eu nele, esse dá muito fruto; pois sem mim vocês não podem fazer coisa alguma.', reference: 'João 15:5' } 
      }
    ]
  },
];

const DEVOTIONALS: Devotional[] = [
  {
    id: 'dev-1',
    day: 1,
    title: 'O Deus que Cura',
    verse: { text: 'Ele cura os que têm o coração quebrantado e trata das suas feridas.', reference: 'Salmos 147:3' },
    content: 'Deus não ignora sua dor. Ele é o médico dos médicos e se importa com cada ferida, visível ou invisível. Hoje, entregue a Ele o que mais dói em seu coração.',
    reflection_question: 'Qual ferida você precisa entregar nas mãos de Deus hoje?'
  },
  {
    id: 'dev-2',
    day: 2,
    title: 'Paz em Meio à Tempestade',
    verse: { text: 'Deixo-lhes a paz; a minha paz lhes dou. Não a dou como o mundo a dá. Não se perturbem os seus corações, nem tenham medo.', reference: 'João 14:27' },
    content: 'A paz de Jesus não depende das circunstâncias. Ela é uma âncora segura. Mesmo que o mar esteja agitado, você pode descansar no barco com o Mestre.',
    reflection_question: 'O que tem roubado sua paz e como você pode confiar mais em Jesus?',
    is_premium: true
  },
  {
    id: 'dev-3',
    day: 3,
    title: 'Força na Fraqueza',
    verse: { text: 'Mas ele me disse: "Minha graça é suficiente para você, pois o meu poder se aperfeiçoa na fraqueza".', reference: '2 Coríntios 12:9' },
    content: 'Não tenha medo de admitir que está cansada. É justamente quando reconhecemos nossa limitação que o poder de Deus se manifesta com mais força em nós.',
    reflection_question: 'Em qual área da sua vida você mais precisa da graça de Deus hoje?'
  },
  {
    id: 'dev-4',
    day: 4,
    title: 'O Cuidado de Deus',
    verse: { text: 'Lancem sobre ele toda a sua ansiedade, porque ele tem cuidado de vocês.', reference: '1 Pedro 5:7' },
    content: 'Você não foi feita para carregar o peso do mundo. Deus te convida a lançar sobre Ele suas preocupações, pois Ele cuida de você com amor infinito.',
    reflection_question: 'O que você está tentando carregar sozinha que deveria entregar a Deus?'
  },
  {
    id: 'dev-5',
    day: 5,
    title: 'Renovação Diária',
    verse: { text: 'Graças ao grande amor do Senhor é que não somos consumidos, pois as suas misericórdias são inesgotáveis. Renovam-se cada manhã.', reference: 'Lamentações 3:22-23' },
    content: 'Cada novo dia é uma oportunidade de recomeçar. As misericórdias de Deus são novas hoje para você. Deixe o passado para trás e receba o novo de Deus.',
    reflection_question: 'Como você pode celebrar a misericórdia de Deus nesta manhã?'
  },
  {
    id: 'dev-6',
    day: 6,
    title: 'Esperança Viva',
    verse: { text: 'Pois eu sei os planos que tenho para vocês", diz o Senhor, "planos de fazê-los prosperar e não de causar dano, planos de dar a vocês esperança e um futuro.', reference: 'Jeremias 29:11' },
    content: 'O seu futuro está nas mãos de Alguém que te ama. Os planos de Deus para você são de paz e esperança. Confie no caminho que Ele está traçando.',
    reflection_question: 'Como a promessa de um futuro esperançoso muda sua perspectiva hoje?'
  },
  {
    id: 'dev-7',
    day: 7,
    title: 'Descanso Verdadeiro',
    verse: { text: 'Venham a mim, todos os que estão cansados e sobrecarregados, e eu darei descanso a vocês.', reference: 'Mateus 11:28' },
    content: 'O convite de Jesus é para o descanso da alma. Não é apenas parar de trabalhar, mas encontrar repouso nEle. Encontre tempo hoje para simplesmente estar com Ele.',
    reflection_question: 'Como você pode separar um momento de silêncio para descansar em Deus hoje?'
  }
];

const PROFILE_THEMES = [
  { id: 'default', name: 'Padrão', from: 'from-primary-50', to: 'to-white', accent: 'bg-primary-100', text: 'text-primary-900', border: 'border-primary-200', shadow: 'shadow-primary-900/5', icon: 'text-primary-600', bg: 'bg-primary-900' },
  { id: 'rose', name: 'Rosa Suave', from: 'from-rose-100', to: 'to-white', accent: 'bg-rose-200', text: 'text-rose-900', border: 'border-rose-300', shadow: 'shadow-rose-900/10', icon: 'text-rose-600', bg: 'bg-rose-600' },
  { id: 'emerald', name: 'Verde Esperança', from: 'from-emerald-100', to: 'to-white', accent: 'bg-emerald-200', text: 'text-emerald-900', border: 'border-emerald-300', shadow: 'shadow-emerald-900/10', icon: 'text-emerald-600', bg: 'bg-emerald-600' },
  { id: 'amber', name: 'Âmbar Caloroso', from: 'from-amber-100', to: 'to-white', accent: 'bg-amber-200', text: 'text-amber-900', border: 'border-amber-300', shadow: 'shadow-amber-900/10', icon: 'text-amber-600', bg: 'bg-amber-600' },
  { id: 'indigo', name: 'Índigo Sereno', from: 'from-indigo-100', to: 'to-white', accent: 'bg-indigo-200', text: 'text-indigo-900', border: 'border-indigo-300', shadow: 'shadow-indigo-900/10', icon: 'text-indigo-600', bg: 'bg-indigo-600' },
  { id: 'violet', name: 'Violeta Espiritual', from: 'from-violet-100', to: 'to-white', accent: 'bg-violet-200', text: 'text-violet-900', border: 'border-violet-300', shadow: 'shadow-violet-900/10', icon: 'text-violet-600', bg: 'bg-violet-600' },
];

type Tab = 'home' | 'prayers' | 'community' | 'themes' | 'quiz' | 'profile' | 'devotionals' | 'messages';

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Quem foi o homem que construiu a arca para salvar sua família e os animais do dilúvio?",
    options: ["Moisés", "Abraão", "Noé", "Davi"],
    correctAnswer: 2,
    explanation: "Noé construiu a arca conforme as instruções de Deus para salvar sua família e um casal de cada espécie de animal (Gênesis 6)."
  },
  {
    id: 2,
    question: "Qual é o primeiro livro da Bíblia?",
    options: ["Êxodo", "Gênesis", "Salmos", "Mateus"],
    correctAnswer: 1,
    explanation: "Gênesis é o primeiro livro da Bíblia e narra a criação do mundo e os primeiros patriarcas."
  },
  {
    id: 3,
    question: "Quem derrotou o gigante Golias com apenas uma funda e uma pedra?",
    options: ["Saul", "Salomão", "Davi", "Sansão"],
    correctAnswer: 2,
    explanation: "Davi, ainda jovem, derrotou o gigante filisteu Golias confiando no poder de Deus (1 Samuel 17)."
  },
  {
    id: 4,
    question: "Quantos discípulos Jesus escolheu inicialmente?",
    options: ["7", "10", "12", "40"],
    correctAnswer: 2,
    explanation: "Jesus escolheu 12 apóstolos para acompanhá-lo em seu ministério terreno (Mateus 10:1-4)."
  },
  {
    id: 5,
    question: "Qual mar se abriu para que o povo de Israel passasse a pé enxuto?",
    options: ["Mar Morto", "Mar da Galileia", "Mar Vermelho", "Mar Mediterrâneo"],
    correctAnswer: 2,
    explanation: "Sob a liderança de Moisés, Deus abriu o Mar Vermelho para que os israelitas escapassem do exército egípcio (Êxodo 14)."
  },
  {
    id: 6,
    question: "Quem foi o profeta engolido por um grande peixe após tentar fugir de Deus?",
    options: ["Elias", "Daniel", "Jonas", "Isaías"],
    correctAnswer: 2,
    explanation: "Jonas foi engolido por um grande peixe após desobedecer a ordem de Deus de ir pregar em Nínive (Jonas 1)."
  },
  {
    id: 7,
    question: "Qual o nome da esposa de Abraão que deu à luz Isaque na velhice?",
    options: ["Rebeca", "Raquel", "Sara", "Lia"],
    correctAnswer: 2,
    explanation: "Sara deu à luz Isaque quando tinha 90 anos, cumprindo a promessa de Deus a Abraão (Gênesis 21)."
  },
  {
    id: 8,
    question: "Quem foi vendido como escravo por seus irmãos e depois se tornou governador do Egito?",
    options: ["José", "Benjamim", "Rúben", "Judá"],
    correctAnswer: 0,
    explanation: "José foi vendido por seus irmãos por inveja, mas Deus o exaltou no Egito para salvar muitas vidas (Gênesis 37-41)."
  },
  {
    id: 9,
    question: "Qual é o menor versículo da Bíblia (em português)?",
    options: ["Deus é amor", "Jesus chorou", "Orai sem cessar", "Creia no Senhor"],
    correctAnswer: 1,
    explanation: "João 11:35 contém apenas duas palavras: 'Jesus chorou', sendo o versículo mais curto da Bíblia."
  },
  {
    id: 10,
    question: "Quem recebeu os Dez Mandamentos de Deus no Monte Sinai?",
    options: ["Josué", "Arão", "Moisés", "Samuel"],
    correctAnswer: 2,
    explanation: "Moisés subiu ao Monte Sinai e recebeu as tábuas da Lei escritas pelo dedo de Deus (Êxodo 20)."
  },
  {
    id: 11,
    question: "Qual foi o primeiro milagre realizado por Jesus em seu ministério?",
    options: ["Cura de um cego", "Multiplicação dos pães", "Transformação de água em vinho", "Caminhar sobre as águas"],
    correctAnswer: 2,
    explanation: "Jesus transformou água em vinho durante um casamento em Caná da Galileia (João 2)."
  },
  {
    id: 12,
    question: "Quem foi a rainha que arriscou sua vida para salvar o povo judeu da destruição?",
    options: ["Vasti", "Ester", "Jezabel", "Atalia"],
    correctAnswer: 1,
    explanation: "A rainha Ester intercedeu perante o rei Assuero para salvar os judeus do plano maligno de Hamã (Ester 7)."
  },
  {
    id: 13,
    question: "Qual discípulo negou Jesus três vezes antes do galo cantar?",
    options: ["Judas", "João", "Tiago", "Pedro"],
    correctAnswer: 3,
    explanation: "Pedro negou conhecer Jesus três vezes, conforme Jesus havia profetizado durante a última ceia (Mateus 26)."
  },
  {
    id: 14,
    question: "Quem foi o homem conhecido por sua força extraordinária que vinha de seu cabelo?",
    options: ["Gideão", "Sansão", "Saul", "Jefte"],
    correctAnswer: 1,
    explanation: "Sansão era um nazireu cuja força residia em seu voto de consagração a Deus, simbolizado por seu cabelo (Juízes 16)."
  },
  {
    id: 15,
    question: "Qual é o último livro da Bíblia?",
    options: ["Judas", "Malaquias", "Apocalipse", "Hebreus"],
    correctAnswer: 2,
    explanation: "O livro de Apocalipse, escrito pelo apóstolo João, encerra o cânon bíblico com revelações sobre o fim dos tempos."
  },
  {
    id: 16,
    question: "Quem escreveu a maioria das epístolas (cartas) do Novo Testamento?",
    options: ["Pedro", "João", "Lucas", "Paulo"],
    correctAnswer: 3,
    explanation: "O apóstolo Paulo escreveu 13 das epístolas do Novo Testamento, fundamentando grande parte da doutrina cristã."
  },
  {
    id: 17,
    question: "Qual rei de Israel era famoso por sua imensa sabedoria e por construir o Templo?",
    options: ["Saul", "Davi", "Salomão", "Ezequias"],
    correctAnswer: 2,
    explanation: "Salomão, filho de Davi, pediu sabedoria a Deus e foi o responsável pela construção do primeiro Templo em Jerusalém (1 Reis 3-6)."
  },
  {
    id: 18,
    question: "Qual cidade teve suas muralhas derrubadas após o povo marchar ao redor dela por sete dias?",
    options: ["Babilônia", "Jericó", "Nínive", "Tiro"],
    correctAnswer: 1,
    explanation: "Sob o comando de Josué, as muralhas de Jericó caíram após o povo obedecer às instruções divinas de marchar e tocar trombetas (Josué 6)."
  },
  {
    id: 19,
    question: "Quem foi a mulher que ungiu os pés de Jesus com um perfume muito caro e os enxugou com seus cabelos?",
    options: ["Marta", "Maria Madalena", "Maria (irmã de Lázaro)", "Salomé"],
    correctAnswer: 2,
    explanation: "Maria, irmã de Lázaro, ungiu os pés de Jesus em um ato de profunda adoração e entrega (João 12)."
  },
  {
    id: 20,
    question: "Qual profeta foi levado ao céu em um redemoinho com um carro de fogo?",
    options: ["Eliseu", "Elias", "Enoque", "Malaquias"],
    correctAnswer: 1,
    explanation: "Elias foi transladado ao céu sem passar pela morte, em um evento presenciado por seu sucessor Eliseu (2 Reis 2)."
  }
];

export default function App() {
  const [activeTab, setActiveTab] = React.useState<Tab>('home');
  const [verse, setVerse] = React.useState<Verse | null>(null);
  const [chatOpen, setChatOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<AIChatMessage[]>([]);
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [user, setUser] = React.useState<User | null>(null);
  
  // Direct Messaging States
  const [conversations, setConversations] = React.useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = React.useState<Conversation | null>(null);
  const [directMessages, setDirectMessages] = React.useState<DirectMessage[]>([]);
  const [dmInput, setDmInput] = React.useState('');
  const [dmLoading, setDmLoading] = React.useState(false);
  const [newMsgNotification, setNewMsgNotification] = React.useState<Conversation | null>(null);
  const prevUnreadCountRef = React.useRef(0);
  const [showMessagesTab, setShowMessagesTab] = React.useState(false);
  const [authModal, setAuthModal] = React.useState<'login' | 'register' | null>(null);
  const [authForm, setAuthForm] = React.useState({ email: '', password: '', name: '' });
  const [authError, setAuthError] = React.useState('');
  const [authLoading, setAuthLoading] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [wordOfTheDay, setWordOfTheDay] = React.useState<WordOfTheDay | null>(null);
  const [dailyPrayer, setDailyPrayer] = React.useState<{ title: string; reflection: string; verse: Verse } | null>(null);
  const [amenClicked, setAmenClicked] = React.useState(false);
  const [isAuthChecking, setIsAuthChecking] = React.useState(true);
  const [showFaithModal, setShowFaithModal] = React.useState(false);
  const [faithLevel, setFaithLevel] = React.useState<number | null>(null);
  
  // New State for Prayer and Community
  const [prayers, setPrayers] = React.useState<Prayer[]>([]);
  const [communityPosts, setCommunityPosts] = React.useState<CommunityPost[]>([]);
  const [communitySort, setCommunitySort] = React.useState<'recent' | 'popular'>('recent');
  const [newContent, setNewContent] = React.useState('');
  const [newPrayerContent, setNewPrayerContent] = React.useState('');
  const [themes, setThemes] = React.useState<string[]>(['Gratidão', 'Amor', 'Fé', 'Esperança', 'Perdão', 'Autoestima', 'Luto', 'Paz', 'Fortaleza', 'Ansiedade', 'Cura', 'Medo']);
  const [selectedTheme, setSelectedTheme] = React.useState<string | null>('Ansiedade');
  const [themeVerses, setThemeVerses] = React.useState<Verse[]>([]);
  const [themeLoading, setThemeLoading] = React.useState(false);
  
  // Comments State
  const [expandedComments, setExpandedComments] = React.useState<Set<number>>(new Set());
  const [commentsData, setCommentsData] = React.useState<Record<number, Comment[]>>({});
  const [newCommentContent, setNewCommentContent] = React.useState<Record<number, string>>({});

  const [profileForm, setProfileForm] = React.useState({ 
    name: '', 
    photo_url: '', 
    healing_goals: '', 
    reminders_enabled: false, 
    reminder_time: '08:00',
    profile_theme: 'default'
  });
  const [showDevotionalReminder, setShowDevotionalReminder] = React.useState(false);
  const [profileLoading, setProfileLoading] = React.useState(false);
  const [isEditingProfile, setIsEditingProfile] = React.useState(false);
  const [aiAdvice, setAiAdvice] = React.useState('');
  const [adviceLoading, setAdviceLoading] = React.useState(false);
  const [userStats, setUserStats] = React.useState({ prayers: 0, posts: 0, comments: 0 });
  const [favorites, setFavorites] = React.useState<FavoriteVerse[]>([]);
  const [journeyProgress, setJourneyProgress] = React.useState<Record<string, JourneyProgress>>({});
  const [completedDevotionals, setCompletedDevotionals] = React.useState<Record<string, UserDevotional>>({});
  const [selectedJourney, setSelectedJourney] = React.useState<HealingJourney | null>(null);
  const [selectedDevotional, setSelectedDevotional] = React.useState<Devotional | null>(null);
  const [reflectionAnswer, setReflectionAnswer] = React.useState('');
  const [currentStepIndex, setCurrentStepIndex] = React.useState(0);
  const [showOnboarding, setShowOnboarding] = React.useState(false);
  const [onboardingStep, setOnboardingStep] = React.useState(0);

  // Quiz State
  const [quizActive, setQuizActive] = React.useState(false);
  const [currentQuestions, setCurrentQuestions] = React.useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [quizScore, setQuizScore] = React.useState(0);
  const [showExplanation, setShowExplanation] = React.useState(false);
  const [selectedOption, setSelectedOption] = React.useState<number | null>(null);
  const [quizFinished, setQuizFinished] = React.useState(false);
  const [groups, setGroups] = React.useState<BibleStudyGroup[]>([]);
  const [favoriteDevotionals, setFavoriteDevotionals] = React.useState<FavoriteDevotional[]>([]);
  const [selectedGroup, setSelectedGroup] = React.useState<BibleStudyGroup | null>(null);
  const [groupLessons, setGroupLessons] = React.useState<BibleStudyLesson[]>([]);
  const [lessonsLoading, setLessonsLoading] = React.useState(false);
  const [manualVerse, setManualVerse] = React.useState({ text: '', reference: '' });
  const [copiedId, setCopiedId] = React.useState<number | null>(null);
  const [isAddingManual, setIsAddingManual] = React.useState(false);
  const [checkoutLoading, setCheckoutLoading] = React.useState(false);
  const [notifications, setNotifications] = React.useState<AppNotification[]>([]);
  const [showNotifications, setShowNotifications] = React.useState(false);
  const [replyingTo, setReplyingTo] = React.useState<{ postId: number, commentId: number, userName: string } | null>(null);

  const chatEndRef = React.useRef<HTMLDivElement>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('A imagem deve ter menos de 2MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileForm(prev => ({ ...prev, photo_url: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  React.useEffect(() => {
    async function loadInitial() {
      try {
        // Daily Verse Logic with Caching
        const today = new Date().toLocaleDateString('en-CA');
        const cachedVerse = localStorage.getItem('daily_verse');
        const cachedDate = localStorage.getItem('daily_verse_date');

        if (cachedVerse && cachedDate === today) {
          setVerse(JSON.parse(cachedVerse));
        } else {
          try {
            const v = await getDailyVerse();
            setVerse(v);
            localStorage.setItem('daily_verse', JSON.stringify(v));
            localStorage.setItem('daily_verse_date', today);
          } catch (error) {
            console.error('Erro ao buscar versículo diário:', error);
            setVerse({ text: "O Senhor é o meu pastor; nada me faltará.", reference: "Salmos 23:1" });
          }
        }

        // Word of the Day Logic
        const cachedWord = localStorage.getItem('word_of_the_day');
        const cachedWordDate = localStorage.getItem('word_of_the_day_date');
        const cachedAmen = localStorage.getItem('amen_clicked_date');

        if (cachedAmen === today) {
          setAmenClicked(true);
        } else {
          setAmenClicked(false);
        }

        if (cachedWord && cachedWordDate === today) {
          setWordOfTheDay(JSON.parse(cachedWord));
        } else {
          try {
            const { getWordOfTheDay } = await import('./services/geminiService');
            const w = await getWordOfTheDay();
            setWordOfTheDay(w);
            localStorage.setItem('word_of_the_day', JSON.stringify(w));
            localStorage.setItem('word_of_the_day_date', today);
          } catch (error) {
            console.error('Erro ao buscar palavra do dia:', error);
          }
        }

        // Daily Prayer Logic
        const cachedPrayer = localStorage.getItem('daily_prayer');
        const cachedPrayerDate = localStorage.getItem('daily_prayer_date');
        if (cachedPrayer && cachedPrayerDate === today) {
          setDailyPrayer(JSON.parse(cachedPrayer));
        } else {
          try {
            const { getDailyPrayer } = await import('./services/geminiService');
            const p = await getDailyPrayer();
            setDailyPrayer(p);
            localStorage.setItem('daily_prayer', JSON.stringify(p));
            localStorage.setItem('daily_prayer_date', today);
          } catch (error) {
            console.error('Erro ao buscar oração do dia:', error);
          }
        }

        const cachedFaithDate = localStorage.getItem('faith_level_date');
        if (cachedFaithDate !== today) {
          setShowFaithModal(true);
          setFaithLevel(null);
        }
        
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const userData = await res.json();
          setUser(userData);
          if (userData) {
            setProfileForm({ 
              name: userData.name, 
              photo_url: userData.photo_url || '',
              healing_goals: userData.healing_goals || '',
              reminders_enabled: !!userData.reminders_enabled,
              reminder_time: userData.reminder_time || '08:00',
              profile_theme: userData.profile_theme || 'default'
            });
            fetchJourneyProgress();
            fetchCompletedDevotionals();
            fetchFavoriteDevotionals();
            fetchFavorites();
            // Show onboarding if goals are empty
            if (!userData.healing_goals) {
              setShowOnboarding(true);
            }
          }
        }
      } catch (error) {
        console.error('Erro ao carregar dados iniciais:', error);
      } finally {
        setIsAuthChecking(false);
      }
    }

    loadInitial();

    // Check for date change every hour or when tab becomes visible
    const checkDateChange = () => {
      const today = new Date().toLocaleDateString('en-CA');
      const cachedDate = localStorage.getItem('daily_verse_date');
      if (cachedDate && cachedDate !== today) {
        loadInitial();
      }
    };

    const interval = setInterval(checkDateChange, 1000 * 60 * 60); // Every hour
    window.addEventListener('focus', checkDateChange);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') checkDateChange();
    });

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', checkDateChange);
      document.removeEventListener('visibilitychange', checkDateChange);
    };
  }, []);

  React.useEffect(() => {
    if (isEditingProfile && user) {
      setProfileForm({
        name: user.name || '',
        photo_url: user.photo_url || '',
        healing_goals: user.healing_goals || '',
        reminders_enabled: !!user.reminders_enabled,
        reminder_time: user.reminder_time || '08:00',
        profile_theme: user.profile_theme || 'default'
      });
    }
  }, [isEditingProfile, user]);

  React.useEffect(() => {
    if (activeTab === 'prayers') fetchPrayers();
    if (activeTab === 'community') {
      fetchCommunity();
      fetchGroups();
    }
    if (activeTab === 'profile') {
      fetchStats();
      fetchFavorites();
      fetchCompletedDevotionals();
    }
  }, [activeTab, communitySort]);

  const fetchGroups = async () => {
    try {
      const res = await fetch('/api/groups');
      if (res.ok) {
        const data = await res.json();
        setGroups(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const fetchGroupLessons = async (groupId: string) => {
    setLessonsLoading(true);
    try {
      const res = await fetch(`/api/groups/${groupId}/lessons`);
      if (res.ok) {
        const data = await res.json();
        setGroupLessons(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLessonsLoading(false);
    }
  };

  const fetchFavorites = async () => {
    try {
      const res = await fetch('/api/favorites');
      if (res.ok) {
        const data = await res.json();
        setFavorites(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const fetchJourneyProgress = async () => {
    try {
      const res = await fetch('/api/journeys/progress');
      if (res.ok) {
        const data: JourneyProgress[] = await res.json();
        const progressMap: Record<string, JourneyProgress> = {};
        data.forEach(p => {
          progressMap[p.journey_id] = p;
        });
        setJourneyProgress(progressMap);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const updateJourneyProgress = async (journeyId: string, stepIndex: number, completed: boolean) => {
    if (!user) {
      setAuthModal('login');
      return;
    }
    try {
      const res = await fetch(`/api/journeys/${journeyId}/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ last_step_index: stepIndex, completed })
      });
      if (res.ok) {
        await fetchJourneyProgress();
        if (completed) {
          setSelectedJourney(null);
          setCurrentStepIndex(0);
        }
      } else {
        const errorData = await res.json();
        console.error('Erro ao atualizar progresso da jornada:', errorData.error);
      }
    } catch (error) {
      console.error('Erro na requisição de progresso da jornada:', error);
    }
  };

  const fetchCompletedDevotionals = async () => {
    try {
      const res = await fetch('/api/devotionals/completed');
      if (res.ok) {
        const data: UserDevotional[] = await res.json();
        const completedMap: Record<string, UserDevotional> = {};
        data.forEach(d => {
          completedMap[d.devotional_id] = d;
        });
        setCompletedDevotionals(completedMap);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const fetchFavoriteDevotionals = async () => {
    try {
      const res = await fetch('/api/devotionals/favorites');
      if (res.ok) {
        const data = await res.json();
        setFavoriteDevotionals(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const fetchNotifications = async () => {
    if (!user) return;
    try {
      const res = await fetch('/api/notifications');
      if (res.ok) {
        const data = await res.json();
        setNotifications(data);
      }
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const markNotificationAsRead = async (id: number) => {
    try {
      await fetch(`/api/notifications/${id}/read`, { method: 'PATCH' });
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const markAllNotificationsAsRead = async () => {
    try {
      await fetch('/api/notifications/read-all', { method: 'PATCH' });
      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  };

  const toggleFavoriteDevotional = async (devotionalId: string) => {
    if (!user) return setAuthModal('login');
    try {
      const res = await fetch(`/api/devotionals/${devotionalId}/favorite`, { method: 'POST' });
      if (res.ok) {
        fetchFavoriteDevotionals();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const completeDevotional = async (devotionalId: string, answer: string) => {
    if (!user) {
      setAuthModal('login');
      return;
    }
    try {
      const res = await fetch(`/api/devotionals/${devotionalId}/complete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reflection_answer: answer })
      });
      if (res.ok) {
        await fetchCompletedDevotionals();
        setSelectedDevotional(null);
        setReflectionAnswer('');
      } else if (res.status === 401) {
        setAuthModal('login');
      } else {
        const errorData = await res.json();
        console.error('Erro ao concluir devocional:', errorData.error);
      }
    } catch (error) {
      console.error('Erro na requisição de conclusão do devocional:', error);
    }
  };

  const toggleFavorite = async (verse: Verse) => {
    if (!user) {
      setAuthModal('login');
      return;
    }
    try {
      const res = await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(verse)
      });
      if (res.ok) {
        fetchFavorites();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddManualVerse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualVerse.text || !manualVerse.reference) return;
    await toggleFavorite(manualVerse);
    setManualVerse({ text: '', reference: '' });
    setIsAddingManual(false);
  };

  const handleCheckout = async () => {
    setCheckoutLoading(true);
    try {
      const res = await fetch('/api/checkout/create-session', { method: 'POST' });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || 'Erro ao iniciar checkout');
      }
    } catch (error) {
      console.error(error);
      alert('Erro ao conectar com o servidor de pagamentos');
    } finally {
      setCheckoutLoading(false);
    }
  };

  // Polling for new messages and notifications
  React.useEffect(() => {
    if (!user) return;

    fetchConversations();
    fetchNotifications();
    
    const interval = setInterval(() => {
      fetchConversations();
      fetchNotifications();
      if (activeConversation) {
        fetchDirectMessages(activeConversation.id);
      }
    }, 10000); // Poll every 10 seconds

    return () => clearInterval(interval);
  }, [user, activeConversation?.id]);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/auth/stats');
      if (res.ok) {
        const data = await res.json();
        setUserStats(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  React.useEffect(() => {
    if (selectedTheme) loadThemeVerses(selectedTheme);
  }, [selectedTheme]);

  const fetchPrayers = async () => {
    try {
      const res = await fetch('/api/prayers');
      if (res.ok) {
        const data = await res.json();
        setPrayers(Array.isArray(data) ? data : []);
      } else if (res.status === 401) {
        setUser(null);
      }
    } catch (error) {
      console.error('Erro ao buscar orações:', error);
    }
  };

  const fetchCommunity = async () => {
    const res = await fetch(`/api/community?sort=${communitySort}`);
    const data = await res.json();
    setCommunityPosts(data);
  };

  const handleLike = async (postId: number) => {
    if (!user) return setAuthModal('login');
    try {
      const res = await fetch(`/api/community/${postId}/like`, { method: 'POST' });
      if (res.ok) {
        fetchCommunity();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const loadThemeVerses = async (theme: string) => {
    setThemeLoading(true);
    try {
      const data = await getVersesByTheme(theme);
      setThemeVerses(data);
    } catch (error) {
      console.error(error);
    } finally {
      setThemeLoading(false);
    }
  };

  const handlePostPrayer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return setAuthModal('login');
    if (!newPrayerContent.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/prayers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newPrayerContent }),
      });
      if (res.ok) {
        setNewPrayerContent('');
        fetchPrayers();
        alert('Seu pedido de oração foi enviado com sucesso!');
      } else {
        const errData = await res.json();
        alert(errData.error || 'Erro ao enviar pedido de oração');
      }
    } catch (error) {
      console.error(error);
      alert('Erro de conexão ao enviar pedido');
    } finally {
      setLoading(false);
    }
  };

  const handleIntercede = async (prayerId: number) => {
    if (!user) return setAuthModal('login');
    try {
      const res = await fetch(`/api/prayers/${prayerId}/intercede`, { method: 'POST' });
      if (res.ok) {
        fetchPrayers();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handlePostCommunity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return setAuthModal('login');
    if (!newContent.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newContent }),
      });
      if (res.ok) {
        setNewContent('');
        fetchCommunity();
        alert('Seu testemunho foi compartilhado!');
      } else {
        const errData = await res.json();
        alert(errData.error || 'Erro ao compartilhar testemunho');
      }
    } catch (error) {
      console.error(error);
      alert('Erro de conexão ao compartilhar');
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async (postId: number) => {
    const res = await fetch(`/api/community/${postId}/comments`);
    const data = await res.json();
    setCommentsData(prev => ({ ...prev, [postId]: data }));
  };

  const parseDBDate = (dateStr: string) => {
    if (!dateStr) return new Date();
    // Handle SQLite format: YYYY-MM-DD HH:MM:SS
    if (dateStr.includes(' ') && !dateStr.includes('T')) {
      return new Date(dateStr.replace(' ', 'T') + 'Z');
    }
    return new Date(dateStr);
  };
  const toggleComments = (postId: number) => {
    setExpandedComments(prev => {
      const next = new Set(prev);
      if (next.has(postId)) {
        next.delete(postId);
      } else {
        next.add(postId);
        fetchComments(postId);
      }
      return next;
    });
  };

  const handlePostComment = async (e: React.FormEvent, postId: number) => {
    e.preventDefault();
    if (!user) return setAuthModal('login');
    const content = newCommentContent[postId];
    if (!content?.trim()) return;

    await fetch(`/api/community/${postId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        content,
        parent_id: replyingTo?.postId === postId ? replyingTo.commentId : null
      }),
    });
    setNewCommentContent(prev => ({ ...prev, [postId]: '' }));
    setReplyingTo(null);
    fetchComments(postId);
  };

  const handleShare = async (post: CommunityPost) => {
    const shareData = {
      title: 'Cura & Fé - Comunidade',
      text: `${post.user_name} compartilhou: "${post.content}"`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${shareData.text}\n\nVeja mais em: ${shareData.url}`);
        alert('Conteúdo copiado para a área de transferência!');
      }
    } catch (err) {
      console.error('Erro ao compartilhar:', err);
    }
  };

  const handleShareVerse = async (text: string, reference: string, id: number) => {
    const shareText = `"${text}" — ${reference}\n\nCompartilhado de Refúgio de Cura`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Versículo de Cura',
          text: shareText,
          url: window.location.origin
        });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          copyToClipboard(shareText, id);
        }
      }
    } else {
      copyToClipboard(shareText, id);
    }
  };

  const copyToClipboard = (text: string, id: number) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileLoading(true);
    console.log('[DEBUG] Enviando atualização de perfil:', profileForm);
    try {
      const res = await fetch('/api/auth/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileForm),
      });
      const data = await res.json();
      console.log('[DEBUG] Resposta do servidor:', data);
      if (res.ok) {
        setUser(data);
        alert('Perfil atualizado com sucesso!');
        setIsEditingProfile(false);
        
        // Request notification permission if enabled
        if (profileForm.reminders_enabled && Notification.permission === 'default') {
          await Notification.requestPermission();
        }
      }
    } catch (error) {
      console.error('[DEBUG] Erro ao atualizar perfil:', error);
    } finally {
      setProfileLoading(false);
    }
  };

  const fetchConversations = async () => {
    if (!user) return;
    try {
      const res = await fetch('/api/messages/conversations');
      if (res.ok) {
        const data = await res.json();
        const currentUnreadCount = data.reduce((acc: number, curr: Conversation) => acc + curr.unread_count, 0);
        
        if (currentUnreadCount > prevUnreadCountRef.current) {
          // Find the conversation that has a new unread message
          const newMsgConv = data.find((c: Conversation) => {
            const prevConv = conversations.find(pc => pc.id === c.id);
            return c.unread_count > (prevConv?.unread_count || 0);
          });
          
          if (newMsgConv && activeTab !== 'messages' && activeConversation?.id !== newMsgConv.id) {
            setNewMsgNotification(newMsgConv);
            
            // Browser Notification
            if (Notification.permission === 'granted') {
              new Notification(`Nova mensagem de ${newMsgConv.name}`, {
                body: newMsgConv.last_message,
                icon: newMsgConv.photo_url || '/favicon.ico'
              });
            }

            // Auto hide after 5 seconds
            setTimeout(() => setNewMsgNotification(null), 5000);
          }
        }
        
        prevUnreadCountRef.current = currentUnreadCount;
        setConversations(data);
      }
    } catch (error) {
      console.error('Erro ao buscar conversas:', error);
    }
  };

  const fetchDirectMessages = async (userId: number) => {
    try {
      const res = await fetch(`/api/messages/${userId}`);
      if (res.ok) {
        const data = await res.json();
        setDirectMessages(data);
        // Mark as read
        await fetch(`/api/messages/read/${userId}`, { method: 'POST' });
        fetchConversations(); // Refresh unread counts
      }
    } catch (error) {
      console.error('Erro ao buscar mensagens:', error);
    }
  };

  const handleSendDirectMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dmInput.trim() || !activeConversation || dmLoading) return;

    setDmLoading(true);
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ receiver_id: activeConversation.id, content: dmInput }),
      });
      if (res.ok) {
        setDmInput('');
        fetchDirectMessages(activeConversation.id);
      }
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
    } finally {
      setDmLoading(false);
    }
  };

  const openChatWithUser = (otherUser: { id: number, name: string, photo_url?: string }) => {
    if (!user) return setAuthModal('login');
    if (user.id === otherUser.id) return;

    const existingConv = conversations.find(c => c.id === otherUser.id);
    if (existingConv) {
      setActiveConversation(existingConv);
    } else {
      setActiveConversation({
        id: otherUser.id,
        name: otherUser.name,
        photo_url: otherUser.photo_url,
        last_message: '',
        last_message_time: new Date().toISOString(),
        unread_count: 0
      });
    }
    fetchDirectMessages(otherUser.id);
  };

  React.useEffect(() => {
    if (!user?.reminders_enabled) return;

    const checkReminder = () => {
      const now = new Date();
      const [hours, minutes] = (user.reminder_time || '08:00').split(':').map(Number);
      
      const lastReminderDate = localStorage.getItem('last_devotional_reminder');
      const today = now.toLocaleDateString('en-CA');

      if (lastReminderDate !== today && now.getHours() === hours && now.getMinutes() >= minutes) {
        setShowDevotionalReminder(true);
        localStorage.setItem('last_devotional_reminder', today);
        
        if (Notification.permission === 'granted') {
          new Notification('Momento de Cura', {
            body: 'É hora do seu devocional diário. Vamos nos conectar com a Palavra?',
            icon: '/favicon.ico'
          });
        }
      }
    };

    const interval = setInterval(checkReminder, 60000); // Check every minute
    checkReminder(); // Initial check

    return () => clearInterval(interval);
  }, [user?.reminders_enabled, user?.reminder_time]);

  const handleGetAdvice = async () => {
    if (!profileForm.healing_goals.trim()) {
      alert('Por favor, registre seus objetivos de cura primeiro.');
      return;
    }
    setAdviceLoading(true);
    try {
      const { getPersonalizedAdvice } = await import('./services/geminiService');
      const advice = await getPersonalizedAdvice(profileForm.healing_goals);
      setAiAdvice(advice || '');
    } catch (error) {
      console.error(error);
    } finally {
      setAdviceLoading(false);
    }
  };

  React.useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    const endpoint = authModal === 'login' ? '/api/auth/login' : '/api/auth/register';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(authForm),
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data);
        setAuthModal(null);
        setAuthForm({ email: '', password: '', name: '' });
        setShowPassword(false);
        
        // Fetch all user data after login
        fetchPrayers();
        fetchCommunity();
        fetchFavorites();
        fetchJourneyProgress();
        fetchCompletedDevotionals();
        fetchFavoriteDevotionals();
        fetchStats();

        if (authModal === 'register' || !data.healing_goals) {
          setShowOnboarding(true);
        }
      } else {
        setAuthError(data.error);
      }
    } catch (err) {
      setAuthError('Erro na conexão. Verifique sua internet.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
  };

  const handleQuizAnswer = (optionIndex: number) => {
    if (showExplanation) return;
    setSelectedOption(optionIndex);
    setShowExplanation(true);
    if (optionIndex === currentQuestions[currentQuestionIndex].correctAnswer) {
      setQuizScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setQuizFinished(true);
    }
  };

  const startQuiz = () => {
    const shuffled = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 10);
    setCurrentQuestions(shuffled);
    setCurrentQuestionIndex(0);
    setQuizScore(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setQuizFinished(false);
    setQuizActive(true);
  };

  const resetQuiz = () => {
    startQuiz();
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg: AIChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await getCounselingResponse(messages, input);
      setMessages(prev => [...prev, { role: 'model', text: response || 'Sinto muito, tive um problema ao processar sua mensagem.' }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: 'Houve um erro na conexão. Vamos orar e tentar novamente?' }]);
    } finally {
      setLoading(false);
    }
  };

  if (isAuthChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-primary-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-900 rounded-full animate-spin" />
          <p className="text-primary-600 font-medium animate-pulse">Preparando seu refúgio...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col bg-primary-50">
        <header className="p-6 md:p-8 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-primary-100">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-200 rounded-full flex items-center justify-center">
              <Heart className="text-primary-600 w-5 h-5 fill-primary-600" />
            </div>
            <h1 className="serif text-2xl font-semibold text-primary-900 tracking-tight">Refúgio de Cura</h1>
          </div>
          <button 
            onClick={() => setAuthModal('login')}
            className="bg-primary-900 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-primary-800 transition-all"
          >
            Entrar
          </button>
        </header>

        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-12 max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-primary-600 font-bold">Bem-vinda ao seu lugar de paz</span>
            <h2 className="serif text-5xl md:text-7xl text-primary-900 leading-tight">Um refúgio para sua alma e coração.</h2>
            <p className="text-lg text-primary-600 max-w-2xl mx-auto leading-relaxed">
              Encontre cura emocional, apoio comunitário e a sabedoria da Palavra de Deus em um ambiente seguro e acolhedor feito especialmente para você.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
          >
            {[
              { icon: Heart, title: 'Cura Emocional', desc: 'Versículos e jornadas para restaurar seu coração.' },
              { icon: Users, title: 'Comunidade', desc: 'Compartilhe sua caminhada com outras irmãs.' },
              { icon: MessageCircle, title: 'Apoio Espiritual', desc: 'Pamela, sua conselheira bíblica disponível 24h por dia.' },
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-primary-100 shadow-sm space-y-4">
                <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto">
                  <feature.icon className="text-primary-600 w-6 h-6" />
                </div>
                <h3 className="serif text-xl text-primary-900">{feature.title}</h3>
                <p className="text-sm text-primary-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            <button 
              onClick={() => setAuthModal('register')}
              className="bg-primary-900 text-white px-12 py-5 rounded-full text-lg font-semibold hover:bg-primary-800 transition-all shadow-xl shadow-primary-900/20 flex items-center gap-3 group"
            >
              Começar minha jornada <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </main>

        <footer className="p-10 text-center text-primary-400 text-xs uppercase tracking-widest">
          © 2024 Refúgio de Cura • Feito com amor e fé
        </footer>

        {/* Reuse Auth Modals */}
        <AnimatePresence>
          {authModal && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-primary-900/40 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden"
              >
                <div className="p-10 space-y-8">
                  <div className="text-center space-y-2">
                    <h3 className="serif text-3xl text-primary-900">
                      {authModal === 'login' ? 'Bem-vinda de volta' : 'Crie sua conta'}
                    </h3>
                    <p className="text-primary-500 text-sm">
                      {authModal === 'login' ? 'Entre para continuar sua jornada de cura.' : 'Junte-se a nós nesta caminhada de fé.'}
                    </p>
                  </div>

                  <form onSubmit={handleAuth} className="space-y-4">
                    {authModal === 'register' && (
                      <div className="relative">
                        <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400" />
                        <input 
                          type="text" 
                          placeholder="Seu nome"
                          required
                          value={authForm.name}
                          onChange={e => setAuthForm({...authForm, name: e.target.value})}
                          className="w-full bg-primary-50 border border-primary-100 rounded-2xl pl-12 pr-4 py-4 text-sm focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                        />
                      </div>
                    )}
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400" />
                      <input 
                        type="email" 
                        placeholder="E-mail"
                        required
                        value={authForm.email}
                        onChange={e => setAuthForm({...authForm, email: e.target.value})}
                        className="w-full bg-primary-50 border border-primary-100 rounded-2xl pl-12 pr-4 py-4 text-sm focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                      />
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400" />
                      <input 
                        type="password" 
                        placeholder="Senha"
                        required
                        value={authForm.password}
                        onChange={e => setAuthForm({...authForm, password: e.target.value})}
                        className="w-full bg-primary-50 border border-primary-100 rounded-2xl pl-12 pr-4 py-4 text-sm focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                      />
                    </div>

                    {authError && <p className="text-xs text-red-500 text-center">{authError}</p>}

                    <button 
                      type="submit"
                      className="w-full bg-primary-900 text-white py-4 rounded-2xl font-semibold hover:bg-primary-800 transition-all shadow-lg shadow-primary-900/20"
                    >
                      {authModal === 'login' ? 'Entrar' : 'Cadastrar'}
                    </button>
                  </form>

                  <div className="text-center">
                    <button 
                      onClick={() => setAuthModal(authModal === 'login' ? 'register' : 'login')}
                      className="text-sm text-primary-600 hover:text-primary-900 transition-colors"
                    >
                      {authModal === 'login' ? 'Não tem uma conta? Cadastre-se' : 'Já tem uma conta? Entre'}
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => setAuthModal(null)}
                    className="w-full text-xs text-primary-400 hover:text-primary-600 transition-colors uppercase tracking-widest"
                  >
                    Cancelar
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (showOnboarding) {
    const steps = [
      {
        title: `Bem-vinda, ${user.name}!`,
        description: "Estamos muito felizes em ter você aqui. Este é o seu espaço seguro para cura, reflexão e crescimento espiritual.",
        image: "https://picsum.photos/seed/welcome/800/600",
        icon: Heart
      },
      {
        title: "Jornadas de Cura",
        description: "Explore trilhas guiadas pela Bíblia para superar ansiedade, luto e fortalecer sua autoestima. Um passo de cada vez.",
        image: "https://picsum.photos/seed/journey/800/600",
        icon: Sparkles
      },
      {
        title: "Comunidade e Oração",
        description: "Você não está sozinha. Compartilhe pedidos de oração e encontre apoio em uma comunidade de mulheres que caminham com você.",
        image: "https://picsum.photos/seed/community/800/600",
        icon: Users
      },
      {
        title: "Pamela, sua Conselheira AI",
        description: "Sempre que precisar de uma palavra de conforto ou orientação bíblica, Pamela está pronta para ouvir e orar com você.",
        image: "https://picsum.photos/seed/advice/800/600",
        icon: MessageCircle
      },
      {
        title: "Complete seu Perfil",
        description: "Para uma experiência personalizada, conte-nos um pouco sobre seus objetivos de cura. Como podemos orar por você hoje?",
        isProfile: true,
        icon: UserIcon
      }
    ];

    const currentStep = steps[onboardingStep];

    return (
      <div className="min-h-screen bg-primary-50 flex items-center justify-center p-4 md:p-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px]"
        >
          {/* Left Side: Image/Visual */}
          <div className="md:w-1/2 bg-primary-900 relative overflow-hidden hidden md:block">
            <AnimatePresence mode="wait">
              <motion.img 
                key={onboardingStep}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 0.6, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8 }}
                src={currentStep.image || "https://picsum.photos/seed/profile/800/600"} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            <div className="absolute inset-0 flex items-center justify-center">
              <currentStep.icon className="w-32 h-32 text-white/20" />
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="flex-1 p-8 md:p-16 flex flex-col justify-between">
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <div className="flex gap-1.5">
                  {steps.map((_, i) => (
                    <div 
                      key={i} 
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        i === onboardingStep ? "w-8 bg-primary-900" : "w-1.5 bg-primary-100"
                      )}
                    />
                  ))}
                </div>
                <button 
                  onClick={() => setShowOnboarding(false)}
                  className="text-xs font-bold text-primary-400 hover:text-primary-900 uppercase tracking-widest"
                >
                  Pular
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div 
                  key={onboardingStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="w-16 h-16 bg-primary-50 rounded-3xl flex items-center justify-center md:hidden">
                    <currentStep.icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h2 className="serif text-4xl md:text-5xl text-primary-900 leading-tight">{currentStep.title}</h2>
                  <p className="text-lg text-primary-600 leading-relaxed">{currentStep.description}</p>

                  {currentStep.isProfile && (
                    <div className="space-y-4 pt-4">
                      <textarea 
                        placeholder="Ex: Quero superar a ansiedade e fortalecer minha fé..."
                        className="w-full bg-primary-50 border border-primary-100 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-primary-200 outline-none transition-all min-h-[120px]"
                        value={profileForm.healing_goals}
                        onChange={e => setProfileForm({...profileForm, healing_goals: e.target.value})}
                      />
                      <p className="text-[10px] text-primary-400 uppercase tracking-wider">Isso nos ajuda a personalizar sua experiência.</p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pt-12 flex items-center justify-between">
              <button 
                disabled={onboardingStep === 0}
                onClick={() => setOnboardingStep(prev => prev - 1)}
                className="text-sm font-bold text-primary-400 hover:text-primary-900 disabled:opacity-0 transition-all"
              >
                Anterior
              </button>
              
              {onboardingStep < steps.length - 1 ? (
                <button 
                  onClick={() => setOnboardingStep(prev => prev + 1)}
                  className="bg-primary-900 text-white px-10 py-4 rounded-full font-semibold hover:bg-primary-800 transition-all shadow-xl shadow-primary-900/20 flex items-center gap-2"
                >
                  Próximo <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button 
                  onClick={async () => {
                    if (profileForm.healing_goals) {
                      await handleUpdateProfile(new Event('submit') as any);
                    }
                    setShowOnboarding(false);
                  }}
                  className="bg-emerald-600 text-white px-10 py-4 rounded-full font-semibold hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20"
                >
                  Começar Agora
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  const handleFaithSelection = (level: number) => {
    setFaithLevel(level);
    const today = new Date().toLocaleDateString('en-CA');
    localStorage.setItem('faith_level_date', today);
    localStorage.setItem('faith_level_value', level.toString());
    
    // Auto-close after a delay to show the message
    setTimeout(() => {
      setShowFaithModal(false);
    }, 3000);
  };

  const FaithModal = () => (
    <AnimatePresence>
      {showFaithModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-primary-900/40 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white w-full max-w-md rounded-[3rem] shadow-2xl overflow-hidden p-10 text-center space-y-8 relative"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-400 via-primary-600 to-primary-400" />
            
            <div className="space-y-4">
              <div className="w-20 h-20 bg-primary-50 rounded-3xl flex items-center justify-center text-primary-600 mx-auto">
                <Crown className="w-10 h-10" />
              </div>
              <h3 className="serif text-3xl text-primary-900 leading-tight">Como está seu nível de fé hoje?</h3>
              <p className="text-primary-500 text-sm leading-relaxed">
                Seja sincera com Deus, Ele te ama em qualquer circunstância.
              </p>
            </div>

            {faithLevel === null ? (
              <div className="grid grid-cols-5 gap-3">
                {[1, 2, 3, 4, 5].map((level) => (
                  <button
                    key={level}
                    onClick={() => handleFaithSelection(level)}
                    className="aspect-square rounded-2xl bg-primary-50 text-primary-900 font-bold text-xl hover:bg-primary-900 hover:text-white transition-all active:scale-90 flex items-center justify-center shadow-sm"
                  >
                    {level}
                  </button>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4 py-4"
              >
                <div className="text-5xl">✨</div>
                <p className="text-primary-900 font-medium serif text-xl italic">
                  {faithLevel <= 2 
                    ? "Deus está segurando sua mão. Não tenha medo, Ele renovará suas forças hoje."
                    : faithLevel === 3
                    ? "Continue firme! Sua fé é como uma semente que está crescendo."
                    : "Glória a Deus! Que sua luz continue brilhando e inspirando outras irmãs."}
                </p>
              </motion.div>
            )}

            <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-primary-300 font-bold pt-4 border-t border-primary-50">
              <span>Nível 1: Fraca</span>
              <span>Nível 5: Inabalável</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  const MessageNotificationToast = () => (
    <AnimatePresence>
      {newMsgNotification && (
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 20, scale: 0.9 }}
          onClick={() => {
            setActiveTab('messages');
            setNewMsgNotification(null);
          }}
          className="fixed top-24 right-4 md:right-8 md:w-80 z-[110] cursor-pointer"
        >
          <div className="bg-white rounded-3xl shadow-2xl border border-primary-100 p-4 flex items-center gap-4 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-rose-500" />
            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600 shrink-0 overflow-hidden">
              {newMsgNotification.photo_url ? (
                <img src={newMsgNotification.photo_url} alt={newMsgNotification.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <Mail className="w-5 h-5" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-primary-900 text-sm truncate">{newMsgNotification.name}</h4>
              <p className="text-xs text-primary-500 truncate">
                {newMsgNotification.last_message}
              </p>
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setNewMsgNotification(null);
              }}
              className="text-primary-300 hover:text-primary-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const NotificationToast = () => (
    <AnimatePresence>
      {showDevotionalReminder && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-24 left-4 right-4 md:left-auto md:right-8 md:w-96 z-[110]"
        >
          <div className="bg-white rounded-3xl shadow-2xl border border-primary-100 p-6 flex items-start gap-4 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-2 h-full bg-primary-600" />
            <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600 shrink-0">
              <Bell className="w-6 h-6" />
            </div>
            <div className="flex-1 space-y-1">
              <h4 className="font-bold text-primary-900 serif text-lg">Momento de Cura</h4>
              <p className="text-sm text-primary-600 leading-relaxed">
                É hora do seu devocional diário. Vamos nos conectar com a Palavra?
              </p>
              <div className="pt-3 flex gap-3">
                <button
                  onClick={() => {
                    setActiveTab('devotionals');
                    setShowDevotionalReminder(false);
                  }}
                  className="bg-primary-900 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-primary-800 transition-colors shadow-sm"
                >
                  Começar Agora
                </button>
                <button
                  onClick={() => setShowDevotionalReminder(false)}
                  className="bg-primary-50 text-primary-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-primary-100 transition-colors"
                >
                  Depois
                </button>
              </div>
            </div>
            <button 
              onClick={() => setShowDevotionalReminder(false)}
              className="text-primary-300 hover:text-primary-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="min-h-screen flex flex-col bg-primary-50">
      <FaithModal />
      <NotificationToast />
      <MessageNotificationToast />
      {/* Header */}
      <header className="p-6 md:p-8 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-primary-100">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
          <div className="w-10 h-10 bg-primary-200 rounded-full flex items-center justify-center">
            <Heart className="text-primary-600 w-5 h-5 fill-primary-600" />
          </div>
          <h1 className="serif text-2xl font-semibold text-primary-900 tracking-tight">Refúgio de Cura</h1>
        </div>
        
        <div className="flex items-center gap-6">
          {user ? (
            <div className="flex items-center gap-4 md:gap-6">
              {/* NotificaÃ§Ãµes */}
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 text-primary-600 hover:bg-primary-100 rounded-full transition-all relative"
                >
                  <Bell className="w-5 h-5" />
                  {notifications.filter(n => !n.is_read).length > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                      {notifications.filter(n => !n.is_read).length}
                    </span>
                  )}
                </button>
                
                <AnimatePresence>
                  {showNotifications && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-4 w-80 bg-white rounded-[2rem] shadow-2xl border border-primary-100 overflow-hidden z-[100]"
                    >
                      <div className="p-5 border-b border-primary-100 flex justify-between items-center bg-primary-50/50">
                        <h3 className="serif text-lg text-primary-900 font-semibold">Notificações</h3>
                        <button 
                          onClick={markAllNotificationsAsRead}
                          className="text-[10px] uppercase tracking-widest font-bold text-primary-600 hover:text-primary-900 transition-colors"
                        >
                          Marcar todas
                        </button>
                      </div>
                      <div className="max-h-[30rem] overflow-y-auto">
                        {notifications.length > 0 ? (
                          notifications.map(notification => (
                            <div 
                              key={notification.id}
                              onClick={() => {
                                markNotificationAsRead(notification.id);
                                if (notification.link) {
                                  if (notification.link.includes('community')) {
                                    setActiveTab('community');
                                    // Handle scroll to post logic could be added here or via state
                                  } else if (notification.link.includes('messages')) {
                                    setActiveTab('messages');
                                  }
                                  setShowNotifications(false);
                                }
                              }}
                              className={cn(
                                "p-5 border-b border-primary-50 flex gap-4 cursor-pointer hover:bg-primary-50 transition-all",
                                !notification.is_read && "bg-primary-50/70"
                              )}
                            >
                              <div className="w-10 h-10 rounded-full bg-primary-200 flex-shrink-0 border-2 border-white shadow-sm overflow-hidden">
                                {notification.actor_photo ? (
                                  <img src={notification.actor_photo} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center text-primary-600">
                                    <UserIcon className="w-5 h-5" />
                                  </div>
                                )}
                              </div>
                              <div className="flex-1 space-y-1">
                                <p className={cn(
                                  "text-sm leading-snug",
                                  !notification.is_read ? "text-primary-900 font-semibold" : "text-primary-600 font-medium"
                                )}>
                                  {notification.content}
                                </p>
                                <p className="text-[10px] text-primary-400 font-medium capitalize">
                                  {formatDistanceToNow(new Date(notification.created_at), { addSuffix: true, locale: ptBR })}
                                </p>
                              </div>
                              {!notification.is_read && (
                                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0" />
                              )}
                            </div>
                          ))
                        ) : (
                          <div className="p-10 text-center space-y-3">
                            <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center mx-auto">
                              <Bell className="w-6 h-6 text-primary-300" />
                            </div>
                            <p className="text-sm text-primary-400 font-medium">Nenhuma notificação por enquanto</p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                   )}
                </AnimatePresence>
              </div>

              <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setActiveTab('profile')}>
                <div className="hidden md:block text-right">
                  <p className="text-xs font-bold text-primary-900 group-hover:text-primary-600 transition-colors">{user.name}</p>
                  <button onClick={(e) => { e.stopPropagation(); handleLogout(); }} className="text-[10px] uppercase tracking-widest font-black text-primary-400 hover:text-red-500 transition-colors">Sair</button>
                </div>
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center border-2 border-primary-200 overflow-hidden shadow-sm group-hover:border-primary-400 transition-all">
                  {user.photo_url ? (
                    <img src={user.photo_url} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <img src={`https://picsum.photos/seed/${user.email}/100/100`} alt={user.name} className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
                  )}
                </div>
              </div>
            </div>
          ) : (
            <button 
              onClick={() => setAuthModal('login')}
              className="flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-900 transition-colors"
            >
              <UserIcon className="w-4 h-4" /> Entrar
            </button>
          )}
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row max-w-7xl mx-auto w-full pb-20 md:pb-0">
        {/* Sidebar Menu (Desktop) */}
        <aside className="hidden md:block w-64 p-6 space-y-2 sticky top-24 h-[calc(100vh-6rem)]">
          {[
            { id: 'home', label: 'Início', icon: Home },
            { id: 'devotionals', label: 'Devocionais', icon: Sparkles },
            { id: 'prayers', label: 'Pedidos de Oração', icon: Heart },
            { id: 'community', label: 'Comunidade', icon: Users },
            { id: 'themes', label: 'Versículos por Tema', icon: BookOpen },
            { id: 'quiz', label: 'Quiz Bíblico', icon: HelpCircle },
            { id: 'profile', label: 'Meu Perfil', icon: UserIcon },
          ].map((item) => (
            <motion.button 
              key={item.id}
              onClick={() => setActiveTab(item.id as Tab)}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all relative group",
                activeTab === item.id ? "text-white" : "text-primary-600 hover:bg-primary-100"
              )}
            >
              {activeTab === item.id && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary-900 rounded-2xl shadow-lg shadow-primary-900/20"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <div className="relative z-10">
                <item.icon className={cn("w-5 h-5", activeTab === item.id ? "text-white" : "text-primary-500")} />
              </div>
              <span className="relative z-10">{item.label}</span>
            </motion.button>
          ))}
        </aside>

        {/* Bottom Navigation (Mobile) */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-primary-50 px-2 py-3 pb-8 flex justify-around items-center z-50">
          {[
            { id: 'home', label: 'Início', icon: Home },
            { id: 'devotionals', label: 'Devocionais', icon: Sparkles },
            { id: 'prayers', label: 'Oração', icon: Heart },
            { id: 'community', label: 'Comunidade', icon: Users },
            { id: 'themes', label: 'Temas', icon: BookOpen },
            { id: 'quiz', label: 'Quiz', icon: HelpCircle },
            { id: 'profile', label: 'Perfil', icon: UserIcon },
          ].map((item) => (
            <motion.button 
              key={item.id}
              onClick={() => setActiveTab(item.id as Tab)}
              whileTap={{ scale: 0.92 }}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all relative min-w-[60px]",
                activeTab === item.id ? "text-primary-900" : "text-primary-400"
              )}
            >
              {activeTab === item.id && (
                <motion.div 
                  layoutId="activeTabMobile"
                  className="absolute inset-x-1 inset-y-0 bg-primary-50 rounded-2xl"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <motion.div
                animate={{ 
                  y: activeTab === item.id ? -2 : 0,
                  scale: activeTab === item.id ? 1.15 : 1
                }}
                className="relative z-10"
              >
                <item.icon className={cn("w-5 h-5", activeTab === item.id && "fill-primary-900")} />
              </motion.div>
              <span className={cn(
                "text-[8px] font-black uppercase tracking-[0.15em] relative z-10 transition-all duration-300",
                activeTab === item.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 h-0 overflow-hidden"
              )}>
                {item.label}
              </span>
            </motion.button>
          ))}
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 p-6 pb-24 md:pb-10 md:p-10">
          <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <motion.div 
                key="home"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-16"
              >
                {/* Daily Verse Hero */}
                <section className="relative overflow-hidden rounded-[2rem] bg-primary-100 p-8 md:p-16 text-center space-y-6">
                  <span className="text-xs uppercase tracking-[0.2em] text-primary-600 font-semibold">Versículo do Dia</span>
                  {verse ? (
                    <div className="space-y-4 max-w-2xl mx-auto relative">
                      <p className="serif text-3xl md:text-4xl italic leading-tight text-primary-900">"{verse.text}"</p>
                      <p className="text-primary-600 font-medium">— {verse.reference}</p>
                      <div className="pt-4 flex justify-center gap-4">
                        <button 
                          onClick={() => toggleFavorite(verse)}
                          className={cn(
                            "flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold transition-all",
                            favorites.some(f => f.text === verse.text)
                              ? "bg-primary-900 text-white"
                              : "bg-white text-primary-900 border border-primary-200 hover:bg-primary-50"
                          )}
                        >
                          <Bookmark className={cn("w-4 h-4", favorites.some(f => f.text === verse.text) && "fill-current")} />
                          {favorites.some(f => f.text === verse.text) ? 'Favoritado' : 'Favoritar'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="animate-pulse space-y-4 max-w-2xl mx-auto">
                      <div className="h-8 bg-primary-200 rounded w-3/4 mx-auto" />
                      <div className="h-4 bg-primary-200 rounded w-1/4 mx-auto" />
                    </div>
                  )}
                </section>

                {/* Word of the Day Section */}
                <section className="bg-white rounded-[3rem] border border-primary-100 shadow-xl shadow-primary-900/5 overflow-hidden relative group">
                  <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-400 via-primary-600 to-primary-400" />
                  <div className="p-10 md:p-16 space-y-10 relative">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600">
                        <Quote className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase tracking-[0.3em] text-primary-400 font-bold">Palavra do Dia</span>
                        <h2 className="serif text-3xl md:text-4xl text-primary-900 tracking-tight leading-tight">
                          {wordOfTheDay?.title || 'Carregando...'}
                        </h2>
                      </div>
                    </div>

                    <div className="space-y-8">
                      <div className="prose prose-primary max-w-none">
                        <div className="text-primary-700 text-lg leading-relaxed space-y-4 italic font-medium">
                          {wordOfTheDay?.content.split('\n').map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}
                        </div>
                      </div>

                      <div className="bg-primary-50/50 rounded-[2rem] p-8 border border-primary-100 relative overflow-hidden group/verse">
                        <div className="absolute -right-4 -bottom-4 opacity-5 group-hover/verse:scale-110 transition-transform">
                          <BookOpen className="w-32 h-32 text-primary-900" />
                        </div>
                        <div className="relative space-y-4">
                          <p className="serif text-xl text-primary-900 leading-relaxed italic">
                            "{wordOfTheDay?.verse.text}"
                          </p>
                          <p className="text-primary-600 font-bold tracking-wide">— {wordOfTheDay?.verse.reference}</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-8 border-t border-primary-50">
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={() => {
                            if (amenClicked) return;
                            setAmenClicked(true);
                            localStorage.setItem('amen_clicked_date', new Date().toLocaleDateString('en-CA'));
                          }}
                          disabled={amenClicked}
                          className={cn(
                            "group flex items-center gap-3 px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-lg active:scale-95",
                            amenClicked 
                              ? "bg-emerald-50 text-emerald-600 shadow-emerald-900/5 cursor-default"
                              : "bg-primary-900 text-white hover:bg-primary-800 shadow-primary-900/20"
                          )}
                        >
                          {amenClicked ? (
                            <>Amém! 🙏</>
                          ) : (
                            <>Dizer Amém 🙏</>
                          )}
                        </button>
                        {amenClicked && (
                          <motion.p 
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-emerald-600 font-medium text-sm italic"
                          >
                            Que assim seja em sua vida!
                          </motion.p>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-6 text-primary-400">
                        <div className="flex flex-col items-end">
                          <span className="text-[10px] uppercase tracking-widest font-bold">Compartilhar</span>
                          <div className="flex gap-4 mt-2">
                            <button 
                              onClick={() => handleShareVerse(wordOfTheDay?.verse.text || '', wordOfTheDay?.verse.reference || '', 9999)}
                              className="p-3 bg-primary-50 rounded-xl hover:bg-primary-100 transition-colors text-primary-600"
                            >
                              <Share2 className="w-5 h-5" />
                            </button>
                            <button 
                              onClick={() => toggleFavorite(wordOfTheDay?.verse || { text: '', reference: '' })}
                              className="p-3 bg-primary-50 rounded-xl hover:bg-primary-100 transition-colors text-primary-600"
                            >
                              <Bookmark className={cn("w-5 h-5", favorites.some(f => f.text === wordOfTheDay?.verse.text) && "fill-current")} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Oração do Dia Section */}
                <section className="bg-gradient-to-br from-rose-50 to-white rounded-[3rem] border border-rose-100 shadow-xl shadow-rose-900/5 overflow-hidden relative">
                  <div className="p-10 md:p-16 space-y-10">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center text-rose-600">
                        <Heart className="w-6 h-6 fill-rose-600" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase tracking-[0.3em] text-rose-400 font-bold">Oração do Dia</span>
                        <h2 className="serif text-3xl md:text-4xl text-primary-900 tracking-tight leading-tight">
                          {dailyPrayer?.title || 'Preparando sua oração...'}
                        </h2>
                      </div>
                    </div>

                    <div className="space-y-8">
                      <div className="prose prose-primary max-w-none">
                        <div className="text-primary-700 text-lg leading-relaxed space-y-4 italic font-medium">
                          {dailyPrayer?.reflection.split('\n').map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white/80 backdrop-blur-sm rounded-[2rem] p-8 border border-rose-100 relative group/prayer">
                        <div className="relative space-y-4">
                          <p className="serif text-xl text-primary-900 leading-relaxed italic">
                            "{dailyPrayer?.verse.text}"
                          </p>
                          <p className="text-rose-500 font-bold tracking-wide">— {dailyPrayer?.verse.reference}</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-rose-100 flex justify-center">
                      <button 
                        onClick={() => {
                          if (dailyPrayer?.verse) toggleFavorite(dailyPrayer.verse);
                        }}
                        className="flex items-center gap-2 text-rose-600 hover:text-rose-700 font-bold text-sm uppercase tracking-widest transition-all hover:scale-105"
                      >
                        <Bookmark className="w-4 h-4" />
                        Guardar no Coração
                      </button>
                    </div>
                  </div>
                </section>

                {/* Healing Journeys */}
                <section className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h2 className="serif text-3xl text-primary-900">
                      {selectedJourney ? selectedJourney.title : 'Jornadas de Cura'}
                    </h2>
                    {selectedJourney && (
                      <button 
                        onClick={() => { setSelectedJourney(null); setCurrentStepIndex(0); }}
                        className="text-sm font-bold text-primary-600 hover:text-primary-900 transition-colors flex items-center gap-2"
                      >
                        Voltar para a lista
                      </button>
                    )}
                  </div>

                  <AnimatePresence mode="wait">
                    {!selectedJourney ? (
                      <motion.div 
                        key="journey-list"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6"
                      >
                        {JOURNEYS.map((journey) => {
                          const progress = journeyProgress[journey.id];
                          const isCompleted = progress?.completed;
                          const currentStep = progress?.last_step_index || 0;
                          const totalSteps = journey.steps.length;
                          const percent = Math.round((currentStep / (totalSteps - 1)) * 100);

                          return (
                            <div 
                              key={journey.id} 
                              onClick={() => {
                                if (journey.is_premium && !user?.is_premium) {
                                  setActiveTab('profile');
                                  alert('Esta jornada é exclusiva para membros Premium.');
                                  return;
                                }
                                setSelectedJourney(journey);
                                setCurrentStepIndex(progress?.last_step_index || 0);
                              }}
                              className="group bg-white p-8 rounded-3xl border border-primary-100 hover:border-primary-200 hover:shadow-xl transition-all cursor-pointer flex flex-col gap-6 relative overflow-hidden"
                            >
                              {isCompleted && (
                                <div className="absolute top-0 right-0 bg-emerald-500 text-white px-4 py-1 rounded-bl-2xl text-[10px] font-bold uppercase tracking-widest">
                                  Concluída
                                </div>
                              )}
                              <div className="flex gap-6">
                                <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary-100 transition-colors relative">
                                  {journey.icon === 'Heart' && <Heart className="text-primary-500 w-6 h-6" />}
                                  {journey.icon === 'Sparkles' && <Sparkles className="text-primary-500 w-6 h-6" />}
                                  {journey.icon === 'BookOpen' && <BookOpen className="text-primary-500 w-6 h-6" />}
                                  {journey.icon === 'MessageCircle' && <MessageCircle className="text-primary-500 w-6 h-6" />}
                                  
                                  {journey.is_premium && !user?.is_premium && (
                                    <div className="absolute -top-2 -right-2 bg-amber-100 text-amber-700 p-1 rounded-lg border-2 border-white shadow-sm">
                                      <Lock className="w-3 h-3" />
                                    </div>
                                  )}
                                </div>
                                <div className="space-y-2 flex-1">
                                  <div className="flex items-center gap-2">
                                    <h3 className="serif text-xl font-semibold text-primary-900">{journey.title}</h3>
                                    {journey.is_premium && (
                                      <div className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full text-[8px] font-bold">PREMIUM</div>
                                    )}
                                  </div>
                                  <p className="text-primary-600 text-sm leading-relaxed">{journey.description}</p>
                                </div>
                              </div>
                              
                              {progress && !isCompleted && (
                                <div className="space-y-2">
                                  <div className="flex justify-between text-[10px] font-bold text-primary-400 uppercase tracking-widest">
                                    <span>Progresso</span>
                                    <span>{percent}%</span>
                                  </div>
                                  <div className="h-1.5 bg-primary-50 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary-900 transition-all duration-500" style={{ width: `${percent}%` }} />
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </motion.div>
                    ) : (
                      <motion.div 
                        key="journey-detail"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="bg-white rounded-[2.5rem] border border-primary-100 shadow-sm overflow-hidden"
                      >
                        <div className="p-8 md:p-12 space-y-10">
                          {/* Progress Bar */}
                          <div className="flex gap-2">
                            {selectedJourney.steps.map((_, i) => (
                              <div 
                                key={i} 
                                className={cn(
                                  "h-1.5 flex-1 rounded-full transition-all duration-500",
                                  i <= currentStepIndex ? "bg-primary-900" : "bg-primary-100"
                                )}
                              />
                            ))}
                          </div>

                          <div className="space-y-8">
                            <div className="space-y-2">
                              <span className="text-xs font-black uppercase tracking-[0.2em] text-primary-400">
                                Passo {currentStepIndex + 1} de {selectedJourney.steps.length}
                              </span>
                              <h3 className="serif text-3xl text-primary-900">
                                {selectedJourney.steps[currentStepIndex].title}
                              </h3>
                            </div>

                            <div className="prose prose-primary max-w-none">
                              <p className="text-lg text-primary-700 leading-relaxed">
                                {selectedJourney.steps[currentStepIndex].content}
                              </p>
                            </div>

                            {selectedJourney.steps[currentStepIndex].verse && (
                              <div className="bg-primary-50 p-8 rounded-3xl border border-primary-100 space-y-4 relative overflow-hidden group">
                                <Quote className="absolute -top-4 -left-4 w-24 h-24 text-primary-200/50 -rotate-12 group-hover:rotate-0 transition-transform duration-700" />
                                <div className="relative z-10 space-y-3">
                                  <div className="flex justify-between items-start gap-4">
                                    <p className="serif text-xl italic text-primary-900 leading-tight">
                                      "{selectedJourney.steps[currentStepIndex].verse.text}"
                                    </p>
                                    <button 
                                      onClick={() => toggleFavorite(selectedJourney.steps[currentStepIndex].verse!)}
                                      className={cn(
                                        "p-2 rounded-xl transition-all shrink-0",
                                        favorites.some(f => f.text === selectedJourney.steps[currentStepIndex].verse?.text)
                                          ? "bg-primary-900 text-white"
                                          : "bg-white text-primary-300 hover:text-primary-600"
                                      )}
                                    >
                                      <Bookmark className={cn("w-4 h-4", favorites.some(f => f.text === selectedJourney.steps[currentStepIndex].verse?.text) && "fill-current")} />
                                    </button>
                                  </div>
                                  <p className="text-sm font-bold text-primary-600">
                                    — {selectedJourney.steps[currentStepIndex].verse.reference}
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center justify-between pt-6 border-t border-primary-50">
                            <button 
                              disabled={currentStepIndex === 0}
                              onClick={() => {
                                const nextIndex = currentStepIndex - 1;
                                setCurrentStepIndex(nextIndex);
                                updateJourneyProgress(selectedJourney.id, nextIndex, false);
                              }}
                              className="px-6 py-3 rounded-2xl text-sm font-bold text-primary-600 hover:bg-primary-50 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
                            >
                              Anterior
                            </button>
                            
                            {currentStepIndex < selectedJourney.steps.length - 1 ? (
                              <button 
                                onClick={() => {
                                  const nextIndex = currentStepIndex + 1;
                                  setCurrentStepIndex(nextIndex);
                                  updateJourneyProgress(selectedJourney.id, nextIndex, false);
                                }}
                                className="bg-primary-900 text-white px-8 py-3 rounded-2xl text-sm font-bold hover:bg-primary-800 transition-all shadow-lg shadow-primary-900/10 flex items-center gap-2"
                              >
                                Próximo Passo <ArrowRight className="w-4 h-4" />
                              </button>
                            ) : (
                              <button 
                                onClick={() => { 
                                  updateJourneyProgress(selectedJourney.id, currentStepIndex, true);
                                  setSelectedJourney(null); 
                                  setCurrentStepIndex(0); 
                                }}
                                className="bg-emerald-600 text-white px-8 py-3 rounded-2xl text-sm font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/10"
                              >
                                Concluir Jornada
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </section>

                {/* AI Counselor CTA */}
                <section className="bg-primary-900 text-primary-50 rounded-[2rem] p-10 md:p-16 flex flex-col md:flex-row items-center gap-10">
                  <div className="flex-1 space-y-6">
                    <h2 className="serif text-4xl leading-tight">Precisa de uma palavra agora?</h2>
                    <p className="text-primary-200">Pamela, sua conselheira virtual, está disponível 24h para você.</p>
                    <button onClick={() => setChatOpen(true)} className="bg-primary-100 text-primary-900 px-8 py-4 rounded-full font-semibold hover:bg-white transition-colors">Conversar Agora</button>
                  </div>
                  <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-primary-800 shrink-0">
                    <img src="https://picsum.photos/seed/healing/400/400" alt="Healing" className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
                  </div>
                </section>
              </motion.div>
            )}

            {activeTab === 'devotionals' && (
              <motion.div 
                key="devotionals"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-4xl mx-auto space-y-10 pb-12"
              >
                <div className="text-center space-y-4">
                  <h2 className="serif text-4xl md:text-5xl text-primary-900 tracking-tight">Jornada de 7 Dias</h2>
                  <p className="text-primary-600 max-w-xl mx-auto">Complete um devocional por dia para fortalecer sua caminhada espiritual e encontrar cura na Palavra.</p>
                </div>

                {!selectedDevotional ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {DEVOTIONALS.map((dev) => {
                      const isCompleted = !!completedDevotionals[dev.id];
                      return (
                        <div 
                          key={dev.id}
                          onClick={() => {
                            if (dev.is_premium && !user?.is_premium) {
                              setActiveTab('profile');
                              alert('Este devocional é exclusivo para membros Premium.');
                              return;
                            }
                            setSelectedDevotional(dev);
                          }}
                          className={cn(
                            "group p-8 rounded-[2.5rem] border transition-all cursor-pointer relative overflow-hidden flex flex-col gap-6",
                            isCompleted 
                              ? "bg-emerald-50 border-emerald-100 opacity-80" 
                              : "bg-white border-primary-100 hover:border-primary-200 hover:shadow-xl"
                          )}
                        >
                          <div className="flex justify-between items-start">
                            <div className={cn(
                              "w-12 h-12 rounded-2xl flex items-center justify-center font-bold serif text-xl",
                              isCompleted ? "bg-emerald-100 text-emerald-700" : "bg-primary-50 text-primary-700"
                            )}>
                              {dev.day}
                            </div>
                            <div className="flex items-center gap-2">
                              {dev.is_premium && !user?.is_premium && (
                                <div className="bg-amber-100 text-amber-700 p-1.5 rounded-xl" title="Conteúdo Premium">
                                  <Lock className="w-4 h-4" />
                                </div>
                              )}
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleFavoriteDevotional(dev.id);
                                }}
                                className={cn(
                                  "p-2 rounded-xl transition-all",
                                  favoriteDevotionals.some(f => f.devotional_id === dev.id)
                                    ? "bg-amber-100 text-amber-600"
                                    : "bg-primary-50 text-primary-300 hover:text-amber-400"
                                )}
                              >
                                <Bookmark className={cn("w-4 h-4", favoriteDevotionals.some(f => f.devotional_id === dev.id) && "fill-current")} />
                              </button>
                              {isCompleted && (
                                <div className="bg-emerald-500 text-white p-1.5 rounded-full">
                                  <Sparkles className="w-4 h-4" />
                                </div>
                              )}
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <h3 className="serif text-xl font-semibold text-primary-900">{dev.title}</h3>
                            <div className="flex items-center justify-between">
                              <p className="text-primary-500 text-xs font-medium italic">— {dev.verse.reference}</p>
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleFavorite(dev.verse);
                                }}
                                className={cn(
                                  "p-1 rounded-lg transition-all",
                                  favorites.some(f => f.text === dev.verse.text)
                                    ? "text-primary-900"
                                    : "text-primary-300 hover:text-primary-600"
                                )}
                                title="Favoritar versículo"
                              >
                                <Bookmark className={cn("w-3 h-3", favorites.some(f => f.text === dev.verse.text) && "fill-current")} />
                              </button>
                            </div>
                          </div>

                          <div className="mt-auto pt-4 border-t border-primary-50 flex items-center justify-between text-xs font-bold uppercase tracking-widest text-primary-400">
                            <span>{isCompleted ? 'Concluído' : 'Iniciar'}</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white p-10 md:p-16 rounded-[3.5rem] border border-primary-100 shadow-2xl space-y-10 relative"
                  >
                    <button 
                      onClick={() => {
                        setSelectedDevotional(null);
                        setReflectionAnswer('');
                      }}
                      className="absolute top-8 right-8 text-primary-300 hover:text-primary-900 transition-colors"
                    >
                      <ChevronDown className="w-8 h-8 rotate-90" />
                    </button>

                    <div className="space-y-8 max-w-2xl mx-auto">
                      <div className="space-y-2 text-center">
                        <span className="text-xs font-bold text-primary-400 uppercase tracking-[0.3em]">Dia {selectedDevotional.day}</span>
                        <h3 className="serif text-4xl text-primary-900">{selectedDevotional.title}</h3>
                      </div>

                      <div className="bg-primary-50/50 p-8 rounded-[2.5rem] border border-primary-100 relative">
                        <Quote className="absolute -top-4 -left-4 w-12 h-12 text-primary-200 opacity-50" />
                        <div className="flex flex-col items-center gap-4">
                          <p className="serif text-2xl italic text-primary-900 leading-relaxed text-center">"{selectedDevotional.verse.text}"</p>
                          <div className="flex items-center gap-4">
                            <p className="text-primary-500 font-bold text-sm uppercase tracking-widest">— {selectedDevotional.verse.reference}</p>
                            <button 
                              onClick={() => toggleFavorite(selectedDevotional.verse)}
                              className={cn(
                                "p-2 rounded-xl transition-all",
                                favorites.some(f => f.text === selectedDevotional.verse.text)
                                  ? "bg-primary-900 text-white"
                                  : "bg-white text-primary-300 hover:text-primary-600 border border-primary-100"
                              )}
                            >
                              <Bookmark className={cn("w-4 h-4", favorites.some(f => f.text === selectedDevotional.verse.text) && "fill-current")} />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="prose prose-lg prose-primary max-w-none text-primary-700 leading-relaxed">
                        <p>{selectedDevotional.content}</p>
                      </div>

                      <div className="pt-10 border-t border-primary-50 space-y-6">
                        <div className="space-y-3">
                          <label className="text-sm font-bold text-primary-900 serif">{selectedDevotional.reflection_question}</label>
                          {completedDevotionals[selectedDevotional.id] ? (
                            <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100 text-emerald-900 italic">
                              {completedDevotionals[selectedDevotional.id].reflection_answer}
                            </div>
                          ) : (
                            <textarea 
                              value={reflectionAnswer}
                              onChange={(e) => setReflectionAnswer(e.target.value)}
                              placeholder="Escreva sua reflexão aqui..."
                              className="w-full bg-primary-50/50 border border-primary-100 rounded-[1.5rem] px-6 py-5 text-base focus:ring-4 focus:ring-primary-100 focus:bg-white focus:border-primary-200 outline-none transition-all min-h-[150px] resize-none"
                            />
                          )}
                        </div>

                        {!completedDevotionals[selectedDevotional.id] && (
                          <button 
                            onClick={() => completeDevotional(selectedDevotional.id, reflectionAnswer)}
                            disabled={!reflectionAnswer.trim()}
                            className="w-full bg-primary-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-primary-800 transition-all shadow-xl shadow-primary-900/20 disabled:opacity-50 active:scale-[0.98]"
                          >
                            Concluir Devocional do Dia
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {activeTab === 'prayers' && (
              <motion.div 
                key="prayers"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-3xl mx-auto space-y-10"
              >
                <div className="text-center space-y-4">
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="inline-block p-3 bg-rose-50 rounded-2xl text-rose-500 mb-2"
                  >
                    <Heart className="w-8 h-8 fill-current" />
                  </motion.div>
                  <h2 className="serif text-5xl text-primary-900 tracking-tight">Círculo de Oração</h2>
                  <div className="flex flex-col items-center gap-2">
                    <p className="text-primary-600 text-lg italic font-serif">"Orai uns pelos outros, para que sareis."</p>
                    <div className="flex items-center gap-2 text-primary-400 text-sm font-medium">
                      <span>Tiago 5:16</span>
                      <button 
                        onClick={() => toggleFavorite({ text: "Orai uns pelos outros, para que sareis.", reference: "Tiago 5:16" })}
                        className={cn(
                          "p-1.5 rounded-full transition-all hover:bg-primary-50",
                          favorites.some(f => f.text === "Orai uns pelos outros, para que sareis.")
                            ? "text-rose-500"
                            : "text-primary-300"
                        )}
                        title="Favoritar versículo"
                      >
                        <Bookmark className={cn("w-4 h-4", favorites.some(f => f.text === "Orai uns pelos outros, para que sareis.") && "fill-current")} />
                      </button>
                    </div>
                  </div>
                </div>

                <motion.div 
                  layout
                  className="bg-white/80 backdrop-blur-sm p-8 rounded-[2.5rem] border border-rose-100 shadow-xl shadow-rose-900/5 space-y-6 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                    <Sparkles className="w-24 h-24 text-rose-500" />
                  </div>
                  
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center text-rose-600">
                      <Plus className="w-6 h-6" />
                    </div>
                    <h3 className="serif text-xl text-primary-900">Novo Pedido</h3>
                  </div>

                  <form onSubmit={handlePostPrayer} className="space-y-4 relative z-10">
                    <textarea 
                      value={newPrayerContent}
                      onChange={(e) => setNewPrayerContent(e.target.value)}
                      placeholder="Abra seu coração... Como podemos interceder por você hoje?"
                      className="w-full bg-rose-50/50 border-2 border-transparent focus:border-rose-100 rounded-3xl p-6 text-base focus:ring-4 focus:ring-rose-50 outline-none min-h-[120px] resize-none transition-all placeholder:text-rose-300 text-primary-900"
                    />
                    <div className="flex justify-between items-center">
                      <p className="text-[10px] text-rose-300 uppercase tracking-widest font-bold">Seu pedido será compartilhado com a comunidade</p>
                      <button 
                        type="submit" 
                        disabled={loading || !newPrayerContent.trim()}
                        className="bg-primary-900 text-white px-8 py-4 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-primary-800 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 shadow-lg shadow-primary-900/20"
                      >
                        {loading ? (
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <Send className="w-4 h-4" />
                        )}
                        Postar Pedido
                      </button>
                    </div>
                  </form>
                </motion.div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between px-4">
                    <h3 className="serif text-2xl text-primary-900">Pedidos Recentes</h3>
                    <div className="h-px flex-1 mx-6 bg-gradient-to-r from-rose-100 to-transparent" />
                  </div>

                  <div className="grid grid-cols-1 gap-6">
                    <AnimatePresence mode="popLayout">
                      {prayers.length === 0 ? (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-center py-20 bg-white/50 rounded-[2.5rem] border border-dashed border-primary-200"
                        >
                          <p className="text-primary-400 italic">Nenhum pedido de oração ainda. Seja a primeira a compartilhar.</p>
                        </motion.div>
                      ) : (
                        prayers.map((prayer, index) => (
                          <motion.div 
                            key={prayer.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="group bg-white p-8 rounded-[2.5rem] border border-primary-50 shadow-sm hover:shadow-xl hover:shadow-rose-900/5 transition-all duration-500 relative overflow-hidden"
                          >
                            <div className="absolute top-0 left-0 w-1 h-full bg-rose-100 group-hover:bg-rose-400 transition-colors" />
                            
                            <div className="flex justify-between items-start mb-6">
                              <div className="flex items-center gap-4">
                                {prayer.user_photo ? (
                                  <img src={prayer.user_photo} alt={prayer.user_name} className="w-12 h-12 rounded-2xl object-cover ring-4 ring-primary-50" referrerPolicy="no-referrer" />
                                ) : (
                                  <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-50 rounded-2xl flex items-center justify-center text-primary-600 font-bold text-lg ring-4 ring-primary-50">
                                    {prayer.user_name ? prayer.user_name[0] : '?'}
                                  </div>
                                )}
                                <div>
                                  <h4 className="font-bold text-primary-900">{prayer.user_name}</h4>
                                  <p className="text-[10px] text-primary-300 uppercase tracking-widest font-bold">
                                    {formatDistanceToNow(parseDBDate(prayer.created_at), { addSuffix: true, locale: ptBR })}
                                  </p>
                                </div>
                              </div>
                              
                              {prayer.intercessors_count > 0 && (
                                <div className="flex items-center gap-1 bg-rose-50 px-3 py-1.5 rounded-full">
                                  <Users className="w-3 h-3 text-rose-500" />
                                  <span className="text-[10px] font-bold text-rose-600 uppercase tracking-tighter">
                                    {prayer.intercessors_count} {prayer.intercessors_count === 1 ? 'intercessora' : 'intercessoras'}
                                  </span>
                                </div>
                              )}
                            </div>

                            <div className="relative">
                              <Quote className="absolute -top-2 -left-2 w-8 h-8 text-rose-50 opacity-50" />
                              <p className="text-primary-800 text-lg leading-relaxed font-serif italic pl-6 relative z-10">
                                {prayer.content}
                              </p>
                            </div>

                            <div className="mt-8 pt-6 border-t border-primary-50 flex items-center justify-between">
                              <button 
                                onClick={() => handleIntercede(prayer.id)}
                                className={cn(
                                  "flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold transition-all duration-300",
                                  prayer.user_interceding 
                                    ? "bg-rose-500 text-white shadow-lg shadow-rose-500/30 scale-105" 
                                    : "bg-primary-50 text-primary-600 hover:bg-rose-50 hover:text-rose-600"
                                )}
                              >
                                <Heart className={cn("w-4 h-4", prayer.user_interceding && "fill-current animate-pulse")} />
                                {prayer.user_interceding ? "Estou orando!" : "Vou orar por isso"}
                              </button>

                              <div className="flex -space-x-2">
                                {/* Placeholder for intercessors avatars if we had them */}
                                {[...Array(Math.min(3, prayer.intercessors_count))].map((_, i) => (
                                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-rose-100 flex items-center justify-center">
                                    <Heart className="w-3 h-3 text-rose-400 fill-current" />
                                  </div>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        ))
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'community' && (
              <motion.div 
                key="community"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <div className="space-y-2">
                  <h2 className="serif text-4xl text-primary-900">Comunidade</h2>
                  <p className="text-primary-600">Um espaço para compartilhar testemunhos e palavras de ânimo.</p>
                </div>

                {/* Bible Study Groups Section */}
                <div className="space-y-6">
                  {!selectedGroup ? (
                    <>
                      <div className="flex items-center justify-between">
                        <h3 className="serif text-2xl text-primary-900">Grupos de Estudo Bíblico</h3>
                        <span className="text-xs font-bold text-primary-400 uppercase tracking-widest">Exclusivo para Mulheres</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {groups.map(group => (
                          <div 
                            key={group.id} 
                            onClick={() => {
                              setSelectedGroup(group);
                              fetchGroupLessons(group.id);
                            }}
                            className="group bg-white rounded-3xl border border-primary-100 overflow-hidden hover:border-primary-200 hover:shadow-xl transition-all cursor-pointer"
                          >
                            <div className="h-32 relative overflow-hidden">
                              <img src={group.image_url} alt={group.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                                <span className="bg-primary-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-widest">{group.category}</span>
                              </div>
                            </div>
                            <div className="p-5 space-y-3">
                              <div className="flex justify-between items-start">
                                <h4 className="serif text-lg text-primary-900">{group.name}</h4>
                                <div className="flex items-center gap-1 text-[10px] font-bold text-primary-400">
                                  <Users className="w-3 h-3" /> {group.members_count}
                                </div>
                              </div>
                              <p className="text-xs text-primary-600 line-clamp-2 leading-relaxed">{group.description}</p>
                              <button className="w-full py-2 rounded-xl bg-primary-50 text-primary-900 text-xs font-bold group-hover:bg-primary-900 group-hover:text-white transition-all">
                                Entrar no Grupo
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-white p-8 rounded-[2.5rem] border border-primary-100 space-y-8"
                    >
                      <div className="flex items-center justify-between">
                        <button 
                          onClick={() => setSelectedGroup(null)}
                          className="flex items-center gap-2 text-primary-400 hover:text-primary-900 transition-colors text-sm font-bold uppercase tracking-widest"
                        >
                          <ArrowRight className="w-4 h-4 rotate-180" /> Voltar aos Grupos
                        </button>
                        <span className="bg-primary-100 text-primary-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">{selectedGroup.category}</span>
                      </div>

                      <div className="space-y-4">
                        <h3 className="serif text-3xl text-primary-900">{selectedGroup.name}</h3>
                        <p className="text-primary-600 leading-relaxed">{selectedGroup.description}</p>
                      </div>

                      <div className="space-y-6">
                        <h4 className="serif text-xl text-primary-900 border-b border-primary-50 pb-2">Lições do Grupo</h4>
                        
                        {lessonsLoading ? (
                          <div className="flex justify-center py-10">
                            <div className="w-8 h-8 border-4 border-primary-100 border-t-primary-600 rounded-full animate-spin" />
                          </div>
                        ) : groupLessons.length > 0 ? (
                          <div className="space-y-4">
                            {groupLessons.map((lesson) => (
                              <div key={lesson.id} className="bg-primary-50/50 p-6 rounded-3xl border border-primary-100 space-y-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 bg-primary-900 text-white rounded-xl flex items-center justify-center font-bold text-sm">
                                    {lesson.order_index}
                                  </div>
                                  <h5 className="serif text-lg text-primary-900 font-semibold">{lesson.title}</h5>
                                </div>
                                <p className="text-primary-700 text-sm leading-relaxed">{lesson.content}</p>
                                {lesson.verse_text && (
                                  <div className="bg-white p-4 rounded-2xl border border-primary-100 italic">
                                    <div className="flex justify-between items-start gap-4">
                                      <p className="text-primary-900 text-sm">"{lesson.verse_text}"</p>
                                      <button 
                                        onClick={() => toggleFavorite({ text: lesson.verse_text!, reference: lesson.verse_reference! })}
                                        className={cn(
                                          "p-1.5 rounded-lg transition-all shrink-0",
                                          favorites.some(f => f.text === lesson.verse_text)
                                            ? "bg-primary-900 text-white"
                                            : "bg-primary-50 text-primary-300 hover:text-primary-600"
                                        )}
                                      >
                                        <Bookmark className={cn("w-3 h-3", favorites.some(f => f.text === lesson.verse_text) && "fill-current")} />
                                      </button>
                                    </div>
                                    <p className="text-primary-400 text-[10px] font-bold mt-2 uppercase tracking-widest">— {lesson.verse_reference}</p>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-center text-primary-400 py-10 italic">Nenhuma lição disponível ainda.</p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </div>

                <form onSubmit={handlePostCommunity} className="bg-white p-6 rounded-3xl border border-primary-100 shadow-sm space-y-4">
                  <textarea 
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder="Compartilhe algo que Deus fez em sua vida..."
                    className="w-full bg-primary-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-primary-200 outline-none min-h-[100px] resize-none"
                  />
                  <div className="flex justify-end">
                    <button type="submit" className="bg-primary-900 text-white px-6 py-3 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-primary-800 transition-colors">
                      <MessageCircle className="w-4 h-4" /> Compartilhar
                    </button>
                  </div>
                </form>
                
                <div className="flex items-center justify-between border-b border-primary-50 pb-4">
                  <h3 className="serif text-2xl text-primary-900">Conversas</h3>
                  <div className="flex bg-primary-50 p-1 rounded-xl">
                    <button 
                      onClick={() => setCommunitySort('recent')}
                      className={cn(
                        "px-4 py-2 rounded-lg text-xs font-bold transition-all",
                        communitySort === 'recent' ? "bg-white text-primary-900 shadow-sm" : "text-primary-400 hover:text-primary-600"
                      )}
                    >
                      Recentes
                    </button>
                    <button 
                      onClick={() => setCommunitySort('popular')}
                      className={cn(
                        "px-4 py-2 rounded-lg text-xs font-bold transition-all",
                        communitySort === 'popular' ? "bg-white text-primary-900 shadow-sm" : "text-primary-400 hover:text-primary-600"
                      )}
                    >
                      Populares
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {communityPosts.map((post) => (
                    <div key={post.id} className="bg-white p-8 rounded-[2rem] border border-primary-100 shadow-sm space-y-4">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                            {post.user_name[0]}
                          </div>
                          <div>
                            <p className="font-semibold text-primary-900">{post.user_name}</p>
                            <p className="text-[10px] text-primary-400 uppercase tracking-widest">
                              {formatDistanceToNow(new Date(post.created_at), { addSuffix: true, locale: ptBR })}
                            </p>
                          </div>
                        </div>
                      </div>
                      <p className="text-primary-800 leading-relaxed">{post.content}</p>
                      
                      <div className="pt-4 border-t border-primary-50 flex items-center gap-6">
                        <button 
                          onClick={() => handleLike(post.id)}
                          className={cn(
                            "text-xs font-semibold flex items-center gap-1 transition-colors",
                            post.user_liked ? "text-rose-500" : "text-primary-400 hover:text-rose-400"
                          )}
                        >
                          <Heart className={cn("w-4 h-4", post.user_liked && "fill-current")} /> 
                          {post.likes_count || 0}
                        </button>

                        <button 
                          onClick={() => toggleComments(post.id)}
                          className="text-xs font-semibold text-primary-500 flex items-center gap-1 hover:text-primary-700 transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" /> 
                          {expandedComments.has(post.id) ? 'Ocultar Comentários' : 'Ver Comentários'}
                        </button>

                        {user && user.id !== post.user_id && (
                          <button 
                            onClick={() => openChatWithUser({ id: post.user_id, name: post.user_name })}
                            className="text-xs font-semibold text-primary-500 flex items-center gap-1 hover:text-primary-700 transition-colors"
                          >
                            <Mail className="w-4 h-4" /> 
                            Mensagem
                          </button>
                        )}

                        <button 
                          onClick={() => handleShare(post)}
                          className="text-xs font-semibold text-primary-500 flex items-center gap-1 hover:text-primary-700 transition-colors ml-auto"
                          title="Compartilhar postagem"
                        >
                          <Share2 className="w-4 h-4" /> 
                          Compartilhar
                        </button>
                      </div>

                      <AnimatePresence>
                        {expandedComments.has(post.id) && (
                          <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 space-y-4 pl-4 border-l-2 border-primary-100">
                              {commentsData[post.id]?.filter(c => !c.parent_id).map((comment) => (
                                <div key={comment.id} className="space-y-2">
                                  <div className="bg-primary-50/50 px-4 py-3 rounded-2xl space-y-1">
                                    <div className="flex justify-between items-center">
                                      <span className="text-xs font-bold text-primary-900">{comment.user_name}</span>
                                      <span className="text-[10px] text-primary-400">
                                        {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true, locale: ptBR })}
                                      </span>
                                    </div>
                                    <p className="text-sm text-primary-700">{comment.content}</p>
                                    {user && (
                                      <button 
                                        onClick={() => setReplyingTo({ postId: post.id, commentId: comment.id, userName: comment.user_name })}
                                        className="text-[10px] uppercase font-bold text-primary-400 hover:text-primary-600 transition-colors"
                                      >
                                        Responder
                                      </button>
                                    )}
                                  </div>

                                  {/* Respostas */}
                                  <div className="ml-6 space-y-2">
                                    {commentsData[post.id]?.filter(r => r.parent_id === comment.id).map((reply) => (
                                      <div key={reply.id} className="bg-white border border-primary-50 px-4 py-3 rounded-2xl space-y-1 shadow-sm">
                                        <div className="flex justify-between items-center">
                                          <span className="text-xs font-bold text-primary-900">{reply.user_name}</span>
                                          <span className="text-[10px] text-primary-400">
                                            {formatDistanceToNow(new Date(reply.created_at), { addSuffix: true, locale: ptBR })}
                                          </span>
                                        </div>
                                        <p className="text-sm text-primary-700">{reply.content}</p>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              ))}

                              {user ? (
                                <div className="mt-6 space-y-2">
                                  {replyingTo?.postId === post.id && (
                                    <div className="flex items-center justify-between px-4 py-2 bg-primary-100 rounded-t-2xl text-[10px] font-bold text-primary-600">
                                      <span>Respondendo a {replyingTo.userName}</span>
                                      <button onClick={() => setReplyingTo(null)} className="hover:text-red-500 transition-colors">Cancelar</button>
                                    </div>
                                  )}
                                  <form onSubmit={(e) => handlePostComment(e, post.id)} className="flex gap-2">
                                    <input 
                                      type="text"
                                      value={newCommentContent[post.id] || ''}
                                      onChange={(e) => setNewCommentContent(prev => ({ ...prev, [post.id]: e.target.value }))}
                                      placeholder={replyingTo?.postId === post.id ? `Responder a ${replyingTo.userName}...` : "Escreva um comentário..."}
                                      className={cn(
                                        "flex-1 bg-primary-50 border-none px-4 py-3 text-xs focus:ring-2 focus:ring-primary-200 outline-none transition-all",
                                        replyingTo?.postId === post.id ? "rounded-b-2xl" : "rounded-full"
                                      )}
                                    />
                                    <button 
                                      type="submit"
                                      disabled={!newCommentContent[post.id]?.trim()}
                                      className="bg-primary-900 text-white p-3 rounded-full hover:bg-primary-800 transition-all disabled:opacity-50"
                                    >
                                      <Send className="w-4 h-4" />
                                    </button>
                                  </form>
                                </div>
                              ) : (
                                <p className="text-[10px] text-primary-400 italic mt-4">Faça login para comentar.</p>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'themes' && (
              <motion.div 
                key="themes"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-10"
              >
                <div className="space-y-2">
                  <h2 className="serif text-4xl text-primary-900">Versículos por Tema</h2>
                  <p className="text-primary-600">Encontre a Palavra certa para o seu momento.</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {themes.map(theme => (
                    <button 
                      key={theme}
                      onClick={() => setSelectedTheme(theme)}
                      className={cn(
                        "px-6 py-3 rounded-full text-sm font-medium transition-all",
                        selectedTheme === theme ? "bg-primary-900 text-white shadow-lg" : "bg-white text-primary-600 border border-primary-100 hover:bg-primary-50"
                      )}
                    >
                      {theme}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {themeLoading ? (
                    Array(4).fill(0).map((_, i) => (
                      <div key={i} className="bg-white p-8 rounded-3xl border border-primary-100 animate-pulse space-y-4">
                        <div className="h-4 bg-primary-100 rounded w-3/4" />
                        <div className="h-4 bg-primary-100 rounded w-1/2" />
                      </div>
                    ))
                  ) : (
                    themeVerses.map((v, idx) => (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white p-8 rounded-3xl border border-primary-100 shadow-sm space-y-4 hover:shadow-md transition-shadow relative overflow-hidden group flex flex-col justify-between"
                      >
                        <Quote className="absolute -top-2 -right-2 w-16 h-16 text-primary-50 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="space-y-4 relative z-10">
                          <p className="serif text-xl italic text-primary-900 leading-relaxed">"{v.text}"</p>
                          <p className="text-primary-500 font-semibold text-sm">— {v.reference}</p>
                        </div>
                        <div className="pt-4 relative z-10">
                          <button 
                            onClick={() => toggleFavorite(v)}
                            className={cn(
                              "flex items-center gap-2 text-xs font-bold transition-all",
                              favorites.some(f => f.text === v.text) ? "text-primary-900" : "text-primary-300 hover:text-primary-600"
                            )}
                          >
                            <Bookmark className={cn("w-3 h-3", favorites.some(f => f.text === v.text) && "fill-current")} />
                            {favorites.some(f => f.text === v.text) ? 'Favoritado' : 'Favoritar'}
                          </button>
                        </div>
                      </motion.div>
                    ))
                  )}
                  {selectedTheme && !themeLoading && themeVerses.length === 0 && (
                    <div className="col-span-full py-20 text-center space-y-4">
                      <Search className="w-12 h-12 text-primary-200 mx-auto" />
                      <p className="text-primary-400 italic">Nenhum versículo encontrado para este tema.</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
            {activeTab === 'quiz' && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-2xl mx-auto space-y-8 pb-12"
              >
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-xs font-bold uppercase tracking-widest">
                    <HelpCircle className="w-4 h-4" /> Quiz Bíblico
                  </div>
                  <h2 className="serif text-4xl text-primary-900">Teste seus conhecimentos</h2>
                  <p className="text-primary-600 max-w-md mx-auto">Uma forma divertida e edificante de aprender mais sobre a Palavra de Deus.</p>
                </div>

                {!quizActive && !quizFinished ? (
                  <div className="bg-white p-12 rounded-[3.5rem] border border-primary-100 shadow-xl shadow-primary-900/5 text-center space-y-8">
                    <div className="w-24 h-24 bg-primary-50 rounded-full flex items-center justify-center mx-auto">
                      <BookOpen className="w-12 h-12 text-primary-600" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="serif text-2xl text-primary-900">Pronta para começar?</h3>
                      <p className="text-primary-500">O quiz contém 5 perguntas sobre histórias e ensinamentos bíblicos.</p>
                    </div>
                    <button 
                      onClick={startQuiz}
                      className="bg-primary-900 text-white px-12 py-4 rounded-2xl font-bold hover:bg-primary-800 transition-all shadow-lg shadow-primary-900/20 active:scale-[0.98]"
                    >
                      Iniciar Quiz
                    </button>
                  </div>
                ) : quizFinished ? (
                  <div className="bg-white p-12 rounded-[3.5rem] border border-primary-100 shadow-xl shadow-primary-900/5 text-center space-y-8">
                    <div className="w-24 h-24 bg-primary-50 rounded-full flex items-center justify-center mx-auto">
                      <Sparkles className="w-12 h-12 text-primary-600" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="serif text-3xl text-primary-900">Parabéns!</h3>
                      <p className="text-primary-500">Você completou o quiz bíblico.</p>
                      <div className="mt-6 inline-block px-8 py-4 bg-primary-50 rounded-3xl border border-primary-100">
                        <p className="text-sm text-primary-400 uppercase tracking-widest font-bold">Sua Pontuação</p>
                        <p className="text-5xl font-bold text-primary-900 serif mt-1">{quizScore} / {currentQuestions.length}</p>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                      <button 
                        onClick={resetQuiz}
                        className="bg-primary-900 text-white px-10 py-4 rounded-2xl font-bold hover:bg-primary-800 transition-all shadow-lg shadow-primary-900/20 active:scale-[0.98]"
                      >
                        Tentar Novamente
                      </button>
                      <button 
                        onClick={() => setActiveTab('home')}
                        className="bg-white text-primary-900 border-2 border-primary-100 px-10 py-4 rounded-2xl font-bold hover:bg-primary-50 transition-all active:scale-[0.98]"
                      >
                        Voltar ao Início
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center px-2">
                      <span className="text-xs font-bold text-primary-400 uppercase tracking-widest">Pergunta {currentQuestionIndex + 1} de {currentQuestions.length}</span>
                      <div className="flex gap-1">
                        {currentQuestions.map((_, i) => (
                          <div 
                            key={i} 
                            className={cn(
                              "w-8 h-1.5 rounded-full transition-all",
                              i === currentQuestionIndex ? "bg-primary-600 w-12" : i < currentQuestionIndex ? "bg-primary-200" : "bg-primary-100"
                            )} 
                          />
                        ))}
                      </div>
                    </div>

                    <div className="bg-white p-10 rounded-[3.5rem] border border-primary-100 shadow-xl shadow-primary-900/5 space-y-8">
                      <h3 className="serif text-2xl text-primary-900 leading-snug">
                        {currentQuestions[currentQuestionIndex].question}
                      </h3>

                      <div className="grid gap-3">
                        {currentQuestions[currentQuestionIndex].options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleQuizAnswer(idx)}
                            disabled={showExplanation}
                            className={cn(
                              "w-full text-left p-5 rounded-2xl border-2 transition-all flex items-center justify-between group",
                              selectedOption === null 
                                ? "border-primary-50 hover:border-primary-200 hover:bg-primary-50/50" 
                                : idx === currentQuestions[currentQuestionIndex].correctAnswer
                                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                                  : selectedOption === idx
                                    ? "border-red-200 bg-red-50 text-red-900"
                                    : "border-primary-50 opacity-50"
                            )}
                          >
                            <span className="font-medium">{option}</span>
                            {showExplanation && idx === currentQuestions[currentQuestionIndex].correctAnswer && (
                              <Sparkles className="w-5 h-5 text-emerald-500" />
                            )}
                          </button>
                        ))}
                      </div>

                      <AnimatePresence>
                        {showExplanation && (
                          <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="pt-6 border-t border-primary-50 space-y-4"
                          >
                            <div className={cn(
                              "p-4 rounded-2xl text-sm",
                              selectedOption === currentQuestions[currentQuestionIndex].correctAnswer
                                ? "bg-emerald-50 text-emerald-800 border border-emerald-100"
                                : "bg-red-50 text-red-800 border border-red-100"
                            )}>
                              <p className="font-bold mb-1">
                                {selectedOption === currentQuestions[currentQuestionIndex].correctAnswer ? 'Correto!' : 'Não foi dessa vez.'}
                              </p>
                              <p className="opacity-90">{currentQuestions[currentQuestionIndex].explanation}</p>
                            </div>
                            <button 
                              onClick={handleNextQuestion}
                              className="w-full bg-primary-900 text-white py-4 rounded-2xl font-bold hover:bg-primary-800 transition-all active:scale-[0.98]"
                            >
                              {currentQuestionIndex === currentQuestions.length - 1 ? 'Finalizar Quiz' : 'Próxima Pergunta'}
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'messages' && (
              <motion.div 
                key="messages"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-4xl mx-auto space-y-8 pb-12"
              >
                <div className="bg-white p-8 rounded-[3rem] border border-primary-100 shadow-xl shadow-primary-900/5">
                  <div className="flex items-center justify-between mb-8">
                    <div className="space-y-1">
                      <h2 className="serif text-3xl text-primary-900">Suas Mensagens</h2>
                      <p className="text-primary-500 text-sm">Converse com outras irmãs em Cristo.</p>
                    </div>
                    <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600">
                      <Mail className="w-6 h-6" />
                    </div>
                  </div>

                  {Notification.permission === 'default' && (
                    <div className="mb-8 p-4 bg-amber-50 rounded-2xl border border-amber-100 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Bell className="w-5 h-5 text-amber-600" />
                        <p className="text-xs text-amber-800 font-medium">Deseja receber notificações de novas mensagens?</p>
                      </div>
                      <button 
                        onClick={async () => {
                          await Notification.requestPermission();
                          setActiveTab('messages'); // Refresh
                        }}
                        className="bg-amber-600 text-white px-4 py-2 rounded-xl text-[10px] font-bold hover:bg-amber-700 transition-colors"
                      >
                        Ativar Notificações
                      </button>
                    </div>
                  )}

                  <div className="space-y-4">
                    {conversations.length > 0 ? (
                      conversations.map((conv) => (
                        <button
                          key={conv.id}
                          onClick={() => openChatWithUser(conv)}
                          className="w-full flex items-center gap-4 p-4 rounded-3xl hover:bg-primary-50 transition-all border border-transparent hover:border-primary-100 text-left group"
                        >
                          <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center text-primary-600 font-bold text-xl overflow-hidden border-2 border-white shadow-sm">
                            {conv.photo_url ? (
                              <img src={conv.photo_url} alt={conv.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            ) : (
                              conv.name[0]
                            )}
                          </div>
                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="flex justify-between items-center">
                              <h3 className="font-bold text-primary-900 truncate">{conv.name}</h3>
                              <span className="text-[10px] text-primary-400 uppercase tracking-widest font-bold">
                                {formatDistanceToNow(new Date(conv.last_message_time), { addSuffix: true, locale: ptBR })}
                              </span>
                            </div>
                            <p className={cn(
                              "text-sm truncate",
                              conv.unread_count > 0 ? "text-primary-900 font-bold" : "text-primary-500"
                            )}>
                              {conv.last_message}
                            </p>
                          </div>
                          {conv.unread_count > 0 && (
                            <div className="w-6 h-6 bg-rose-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold shadow-lg shadow-rose-500/20">
                              {conv.unread_count}
                            </div>
                          )}
                          <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center text-primary-300 group-hover:bg-primary-900 group-hover:text-white transition-all">
                            <ArrowRight className="w-5 h-5" />
                          </div>
                        </button>
                      ))
                    ) : (
                      <div className="text-center py-20 space-y-4">
                        <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mx-auto text-primary-200">
                          <MessageSquare className="w-10 h-10" />
                        </div>
                        <div className="space-y-2">
                          <p className="serif text-xl text-primary-900">Nenhuma conversa ainda</p>
                          <p className="text-sm text-primary-500 max-w-xs mx-auto">
                            Inicie uma conversa clicando no botão "Mensagem" no perfil de uma irmã na comunidade.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'profile' && (
              <motion.div 
                key="profile"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-2xl mx-auto space-y-12 pb-12"
              >
                {(() => {
                  const currentTheme = PROFILE_THEMES.find(t => t.id === user?.profile_theme) || PROFILE_THEMES[0];
                  console.log('[DEBUG] Renderizando perfil com tema:', currentTheme.id, currentTheme);
                  return (
                    <div className={cn(
                      "relative pt-16 pb-10 px-8 rounded-[3.5rem] border shadow-xl overflow-hidden text-center transition-all duration-500", 
                      currentTheme.border, 
                      currentTheme.shadow,
                      currentTheme.id === 'default' ? "bg-white" : cn("bg-gradient-to-b", currentTheme.from, "to-white")
                    )}>
                      <div className={cn("absolute top-0 left-0 w-full h-40 bg-gradient-to-br opacity-60", currentTheme.from, currentTheme.to)} />
                      <div className={cn("absolute top-0 right-0 w-64 h-64 rounded-full -mr-32 -mt-32 blur-3xl opacity-20", currentTheme.accent)} />
                      
                      <div className="absolute top-8 right-8 flex gap-2 z-10">
                        <button 
                          onClick={() => setActiveTab('messages')}
                          className={cn("relative p-3 rounded-2xl transition-all shadow-sm active:scale-95", currentTheme.accent, currentTheme.icon, "hover:bg-primary-900 hover:text-white")}
                          title="Minhas Mensagens"
                        >
                          <Mail className="w-6 h-6" />
                          {conversations.some(c => c.unread_count > 0) && (
                            <span className="absolute top-2 right-2 w-3 h-3 bg-rose-500 rounded-full border-2 border-white" />
                          )}
                        </button>
                        <button 
                          onClick={() => setIsEditingProfile(true)}
                          className={cn("p-3 rounded-2xl transition-all shadow-sm active:scale-95", currentTheme.accent, currentTheme.icon, "hover:bg-primary-900 hover:text-white")}
                          title="Configurações do Perfil"
                        >
                          <Settings className="w-6 h-6" />
                        </button>
                      </div>

                      <div className="relative inline-block">
                        <div 
                          className="w-40 h-40 bg-white rounded-full flex items-center justify-center border-8 border-white shadow-2xl overflow-hidden cursor-pointer group relative"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          {profileForm.photo_url ? (
                            <img src={profileForm.photo_url} alt="Profile" className="w-full h-full object-cover group-hover:opacity-75 transition-opacity" referrerPolicy="no-referrer" />
                          ) : (
                            <img src={`https://picsum.photos/seed/${user?.email}/200/200`} alt="Profile" className="w-full h-full object-cover opacity-90 group-hover:opacity-75 transition-opacity" referrerPolicy="no-referrer" />
                          )}
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                            <Camera className="w-8 h-8 text-white" />
                          </div>
                        </div>
                        <input 
                          type="file" 
                          ref={fileInputRef} 
                          className="hidden" 
                          accept="image/*" 
                          onChange={handleFileChange} 
                        />
                        <div 
                          className={cn("absolute bottom-2 right-2 text-white p-3 rounded-full shadow-xl border-4 border-white cursor-pointer hover:scale-110 transition-transform", currentTheme.bg)}
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <Camera className="w-5 h-5" />
                        </div>
                      </div>

                      <div className="mt-6 space-y-2">
                        <div className="flex items-center justify-center gap-3">
                          <h2 className={cn("serif text-4xl tracking-tight", currentTheme.text)}>{user?.name}</h2>
                          {user?.is_premium && (
                            <div className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 shadow-sm">
                              <Crown className="w-3 h-3" /> PREMIUM
                            </div>
                          )}
                        </div>
                        <div className="flex items-center justify-center gap-2 text-primary-500">
                          <Mail className="w-4 h-4" />
                          <span className="text-sm font-medium tracking-wide">{user?.email}</span>
                        </div>
                      </div>

                      <div className="mt-10 pt-8 border-t border-primary-50 grid grid-cols-3 gap-4">
                        <div className={cn(
                          "p-5 rounded-[2rem] border shadow-sm flex flex-col items-center justify-center gap-3 hover:shadow-md transition-all group hover:-translate-y-1", 
                          currentTheme.border,
                          currentTheme.id === 'default' ? "bg-white" : "bg-white/50 backdrop-blur-sm"
                        )}>
                          <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center transition-colors group-hover:bg-primary-900 group-hover:text-white", currentTheme.accent, currentTheme.icon)}>
                            <Heart className="w-5 h-5" />
                          </div>
                          <div className="text-center">
                            <p className={cn("text-2xl font-bold serif leading-none", currentTheme.text)}>
                              {userStats.prayers}
                            </p>
                            <p className="text-[10px] uppercase tracking-widest text-primary-400 font-bold mt-2">Orações</p>
                          </div>
                        </div>

                        <div className={cn(
                          "p-5 rounded-[2rem] border shadow-sm flex flex-col items-center justify-center gap-3 hover:shadow-md transition-all group hover:-translate-y-1", 
                          currentTheme.border,
                          currentTheme.id === 'default' ? "bg-white" : "bg-white/50 backdrop-blur-sm"
                        )}>
                          <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center transition-colors group-hover:bg-primary-900 group-hover:text-white", currentTheme.accent, currentTheme.icon)}>
                            <Users className="w-5 h-5" />
                          </div>
                          <div className="text-center">
                            <p className={cn("text-2xl font-bold serif leading-none", currentTheme.text)}>
                              {userStats.posts}
                            </p>
                            <p className="text-[10px] uppercase tracking-widest text-primary-400 font-bold mt-2">Posts</p>
                          </div>
                        </div>

                        <div className={cn(
                          "p-5 rounded-[2rem] border shadow-sm flex flex-col items-center justify-center gap-3 hover:shadow-md transition-all group hover:-translate-y-1", 
                          currentTheme.border,
                          currentTheme.id === 'default' ? "bg-white" : "bg-white/50 backdrop-blur-sm"
                        )}>
                          <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center transition-colors group-hover:bg-primary-900 group-hover:text-white", currentTheme.accent, currentTheme.icon)}>
                            <MessageSquare className="w-5 h-5" />
                          </div>
                          <div className="text-center">
                            <p className={cn("text-2xl font-bold serif leading-none", currentTheme.text)}>
                              {userStats.comments}
                            </p>
                            <p className="text-[10px] uppercase tracking-widest text-primary-400 font-bold mt-2">Comentários</p>
                          </div>
                        </div>
                      </div>

                      {user?.healing_goals && (
                        <div className={cn(
                          "mt-8 p-6 rounded-3xl border text-left space-y-3",
                          currentTheme.border,
                          currentTheme.id === 'default' ? "bg-primary-50/30" : "bg-white/40"
                        )}>
                          <div className="flex items-center gap-2">
                            <Sparkles className={cn("w-4 h-4", currentTheme.icon)} />
                            <h4 className={cn("text-xs font-bold uppercase tracking-widest", currentTheme.text)}>Objetivos de Cura</h4>
                          </div>
                          <p className="text-sm text-primary-600 leading-relaxed italic">
                            "{user.healing_goals}"
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })()}

                <div className="space-y-12">
                  <AnimatePresence>
                    {isEditingProfile && (
                      <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.9, y: 20 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.9, y: 20 }}
                          className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden"
                        >
                          <div className="p-8 border-b border-primary-50 flex items-center justify-between bg-primary-50/30">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-primary-900 flex items-center justify-center text-white">
                                <Settings className="w-5 h-5" />
                              </div>
                              <h3 className="serif text-2xl text-primary-900">Configurações do Perfil</h3>
                            </div>
                            <button onClick={() => setIsEditingProfile(false)} className="p-2 hover:bg-primary-100 rounded-full transition-colors">
                              <X className="w-6 h-6 text-primary-400" />
                            </button>
                          </div>
                          <div className="p-8 max-h-[70vh] overflow-y-auto space-y-8">
                            <form onSubmit={handleUpdateProfile} className="space-y-8">
                              <div className="space-y-6">
                                <div className="space-y-3">
                                  <label className="text-xs font-bold text-primary-400 uppercase tracking-[0.2em] ml-1">Nome de Exibição</label>
                                  <div className="relative group">
                                    <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-300 group-focus-within:text-primary-600 transition-colors" />
                                    <input 
                                      type="text" 
                                      value={profileForm.name}
                                      onChange={e => setProfileForm({...profileForm, name: e.target.value})}
                                      className="w-full bg-primary-50/50 border border-primary-100 rounded-[1.25rem] pl-14 pr-6 py-5 text-base focus:ring-4 focus:ring-primary-100 focus:bg-white focus:border-primary-200 outline-none transition-all"
                                    />
                                  </div>
                                </div>

                                <div className="space-y-3">
                                  <label className="text-xs font-bold text-primary-400 uppercase tracking-[0.2em] ml-1">Foto de Perfil (URL)</label>
                                  <div className="flex flex-col gap-4">
                                    <div className="flex gap-4">
                                      <button 
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="flex-1 bg-primary-50 border border-primary-100 rounded-2xl py-5 text-sm font-bold text-primary-700 hover:bg-primary-100 transition-all flex items-center justify-center gap-3 shadow-sm active:scale-[0.98]"
                                      >
                                        <Camera className="w-5 h-5" /> Escolher Foto do Dispositivo
                                      </button>
                                      {profileForm.photo_url && (
                                        <button 
                                          type="button"
                                          onClick={() => setProfileForm({...profileForm, photo_url: ''})}
                                          className="px-8 bg-red-50 border border-red-100 rounded-2xl text-sm font-bold text-red-600 hover:bg-red-100 transition-all shadow-sm active:scale-[0.98]"
                                        >
                                          Remover
                                        </button>
                                      )}
                                    </div>
                                    <p className="text-[11px] text-primary-400 ml-1 italic leading-relaxed text-center">
                                      Sua foto será exibida em suas postagens e pedidos de oração.
                                    </p>
                                  </div>
                                </div>

                                <div className="space-y-3">
                                  <label className="text-xs font-bold text-primary-400 uppercase tracking-[0.2em] ml-1">Objetivos de Cura</label>
                                  <textarea 
                                    value={profileForm.healing_goals}
                                    onChange={e => setProfileForm({...profileForm, healing_goals: e.target.value})}
                                    placeholder="Quais áreas da sua vida você deseja que Deus cure?"
                                    className="w-full bg-primary-50/50 border border-primary-100 rounded-[1.25rem] px-6 py-5 text-base focus:ring-4 focus:ring-primary-100 focus:bg-white focus:border-primary-200 outline-none transition-all min-h-[120px] resize-none"
                                  />
                                </div>

                                <div className="space-y-4">
                                  <label className="text-xs font-bold text-primary-400 uppercase tracking-[0.2em] ml-1">Tema do Perfil</label>
                                  <div className="grid grid-cols-3 gap-3">
                                    {PROFILE_THEMES.map((theme) => (
                                      <button
                                        key={theme.id}
                                        type="button"
                                        onClick={() => setProfileForm({ ...profileForm, profile_theme: theme.id })}
                                        className={cn(
                                          "relative h-20 rounded-2xl border-2 transition-all overflow-hidden group",
                                          profileForm.profile_theme === theme.id 
                                            ? "border-primary-900 shadow-lg scale-[1.02]" 
                                            : "border-primary-50 hover:border-primary-200"
                                        )}
                                      >
                                        <div className={cn("absolute inset-0 bg-gradient-to-br", theme.from, theme.to)} />
                                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                                          <div className={cn("w-6 h-6 rounded-full shadow-sm", theme.accent)} />
                                          <span className={cn("text-[10px] font-bold uppercase tracking-tighter", theme.text)}>{theme.name}</span>
                                        </div>
                                        {profileForm.profile_theme === theme.id && (
                                          <div className="absolute top-1 right-1 bg-primary-900 text-white p-0.5 rounded-full">
                                            <Sparkles className="w-2 h-2" />
                                          </div>
                                        )}
                                      </button>
                                    ))}
                                  </div>
                                </div>

                                <div className="pt-6 border-t border-primary-50 space-y-6">
                                  <div className="flex items-center justify-between p-4 bg-primary-50/30 rounded-2xl border border-primary-100">
                                    <div className="flex items-center gap-4">
                                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary-600 shadow-sm">
                                        <Bell className="w-5 h-5" />
                                      </div>
                                      <div className="text-left">
                                        <p className="text-sm font-bold text-primary-900">Lembrete Diário</p>
                                        <p className="text-[11px] text-primary-400">Notificação para seu devocional</p>
                                      </div>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => setProfileForm({ ...profileForm, reminders_enabled: !profileForm.reminders_enabled })}
                                      className={cn(
                                        "w-12 h-6 rounded-full transition-colors relative",
                                        profileForm.reminders_enabled ? "bg-primary-600" : "bg-primary-200"
                                      )}
                                    >
                                      <div className={cn(
                                        "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                                        profileForm.reminders_enabled ? "left-7" : "left-1"
                                      )} />
                                    </button>
                                  </div>

                                  {profileForm.reminders_enabled && (
                                    <motion.div 
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: 'auto' }}
                                      className="space-y-3"
                                    >
                                      <label className="text-xs font-bold text-primary-400 uppercase tracking-[0.2em] ml-1">Horário do Lembrete</label>
                                      <div className="relative group">
                                        <Clock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-300 group-focus-within:text-primary-600 transition-colors" />
                                        <input 
                                          type="time" 
                                          value={profileForm.reminder_time}
                                          onChange={e => setProfileForm({...profileForm, reminder_time: e.target.value})}
                                          className="w-full bg-primary-50/50 border border-primary-100 rounded-[1.25rem] pl-14 pr-6 py-5 text-base focus:ring-4 focus:ring-primary-100 focus:bg-white focus:border-primary-200 outline-none transition-all"
                                        />
                                      </div>
                                    </motion.div>
                                  )}
                                </div>
                              </div>

                              <div className="flex flex-col gap-3">
                                <button 
                                  type="button"
                                  onClick={() => setProfileForm({
                                    ...profileForm,
                                    name: "Teste Usuário " + Math.floor(Math.random() * 1000),
                                    healing_goals: "Testar a cura e o perdão",
                                    profile_theme: PROFILE_THEMES[Math.floor(Math.random() * PROFILE_THEMES.length)].id
                                  })}
                                  className="w-full bg-primary-100 text-primary-900 py-3 rounded-[1.25rem] font-bold text-sm hover:bg-primary-200 transition-all flex justify-center items-center gap-2"
                                >
                                  <Sparkles className="w-4 h-4" /> Auto-preencher Teste
                                </button>

                                <button 
                                  type="submit"
                                  disabled={profileLoading}
                                  className="w-full bg-primary-900 text-white py-5 rounded-[1.25rem] font-bold text-lg hover:bg-primary-800 transition-all shadow-xl shadow-primary-900/20 disabled:opacity-50 flex justify-center items-center gap-3 active:scale-[0.98]"
                                >
                                  {profileLoading ? (
                                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                  ) : (
                                    <>Salvar Alterações <ArrowRight className="w-5 h-5" /></>
                                  )}
                                </button>
                              </div>
                            </form>
                          </div>
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>

                  {/* Devocionais Concluídos Section */}
                  <div className="bg-white p-10 rounded-[2.5rem] border border-primary-100 shadow-sm space-y-8">
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-6 h-6 text-primary-900" />
                      <h3 className="serif text-2xl text-primary-900">Devocionais Concluídos</h3>
                    </div>

                    {Object.keys(completedDevotionals).length > 0 ? (
                      <div className="space-y-6">
                        {Object.entries(completedDevotionals)
                          .sort((a, b) => new Date(b[1].completed_at).getTime() - new Date(a[1].completed_at).getTime())
                          .map(([devId, data]) => {
                            const dev = DEVOTIONALS.find(d => d.id === devId);
                            if (!dev) return null;
                            return (
                              <div key={devId} className="bg-primary-50/50 p-6 rounded-3xl border border-primary-100 space-y-4">
                                <div className="flex justify-between items-start">
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                      <span className="text-[10px] font-bold text-primary-400 uppercase tracking-widest">Dia {dev.day}</span>
                                      <span className="text-[10px] text-primary-300">•</span>
                                      <span className="text-[10px] text-primary-400 uppercase tracking-widest">
                                        {format(new Date(data.completed_at), "dd 'de' MMMM", { locale: ptBR })}
                                      </span>
                                    </div>
                                    <h4 className="serif text-lg text-primary-900">{dev.title}</h4>
                                  </div>
                                  <div className="bg-emerald-100 text-emerald-700 p-1.5 rounded-full">
                                    <Sparkles className="w-3 h-3" />
                                  </div>
                                </div>
                                
                                <div className="space-y-2">
                                  <p className="text-[10px] font-bold text-primary-400 uppercase tracking-widest">Sua Reflexão:</p>
                                  <p className="text-sm text-primary-700 italic leading-relaxed">"{data.reflection_answer}"</p>
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    ) : (
                      <div className="text-center py-10 space-y-4">
                        <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto text-primary-200">
                          <BookOpen className="w-8 h-8" />
                        </div>
                        <p className="text-primary-400 text-sm italic">Você ainda não concluiu nenhum devocional.</p>
                        <button 
                          onClick={() => setActiveTab('devotionals')}
                          className="text-primary-900 text-xs font-bold uppercase tracking-widest hover:underline"
                        >
                          Começar agora
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Meus Favoritos Section (Moved from Favorites Tab) */}
                  <div className="bg-white p-10 rounded-[2.5rem] border border-primary-100 shadow-sm space-y-8">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Bookmark className="w-6 h-6 text-primary-900" />
                        <h3 className="serif text-2xl text-primary-900">Meus Favoritos</h3>
                      </div>
                      <button 
                        onClick={() => setIsAddingManual(true)}
                        className="bg-primary-50 text-primary-900 px-4 py-2 rounded-xl text-xs font-bold hover:bg-primary-100 transition-all flex items-center gap-2"
                      >
                        <Plus className="w-3 h-3" /> Adicionar
                      </button>
                    </div>

                    {isAddingManual && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="bg-primary-50/50 p-6 rounded-3xl border border-primary-100 space-y-6"
                      >
                        <div className="flex justify-between items-center">
                          <h4 className="serif text-lg text-primary-900">Novo Versículo Favorito</h4>
                          <button onClick={() => setIsAddingManual(false)} className="text-primary-400 hover:text-primary-900">
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                        <form onSubmit={handleAddManualVerse} className="space-y-4">
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold text-primary-400 uppercase tracking-widest">Texto do Versículo</label>
                            <textarea 
                              required
                              value={manualVerse.text}
                              onChange={(e) => setManualVerse({ ...manualVerse, text: e.target.value })}
                              placeholder="Ex: O Senhor é o meu pastor, nada me faltará."
                              className="w-full bg-white border border-primary-100 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-primary-200 outline-none min-h-[100px] resize-none"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold text-primary-400 uppercase tracking-widest">Referência</label>
                            <input 
                              required
                              type="text"
                              value={manualVerse.reference}
                              onChange={(e) => setManualVerse({ ...manualVerse, reference: e.target.value })}
                              placeholder="Ex: Salmos 23:1"
                              className="w-full bg-white border border-primary-100 rounded-2xl px-6 py-3 text-sm focus:ring-2 focus:ring-primary-200 outline-none"
                            />
                          </div>
                          <button 
                            type="submit"
                            className="w-full bg-primary-900 text-white py-4 rounded-2xl font-bold hover:bg-primary-800 transition-all"
                          >
                            Salvar nos Favoritos
                          </button>
                        </form>
                      </motion.div>
                    )}

                    {favorites.length > 0 ? (
                      <div className="space-y-4">
                        {favorites.map((fav, idx) => (
                          <motion.div 
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-primary-50/30 p-6 rounded-3xl border border-primary-100 space-y-3 relative group"
                          >
                            <div className="space-y-2">
                              <p className="serif text-lg italic text-primary-900 leading-relaxed">"{fav.text}"</p>
                              <p className="text-primary-500 font-semibold text-xs">— {fav.reference}</p>
                            </div>
                            <div className="pt-3 border-t border-primary-100/50 flex justify-between items-center">
                              <button 
                                onClick={() => toggleFavorite({ text: fav.text, reference: fav.reference })}
                                className="text-primary-400 hover:text-red-500 transition-colors flex items-center gap-2 text-[10px] font-bold"
                              >
                                <X className="w-3 h-3" /> Remover
                              </button>
                              <button 
                                onClick={() => handleShareVerse(fav.text, fav.reference, fav.id)}
                                className={cn(
                                  "transition-all flex items-center gap-2 text-[10px] font-bold",
                                  copiedId === fav.id ? "text-emerald-500" : "text-primary-400 hover:text-primary-900"
                                )}
                              >
                                {copiedId === fav.id ? (
                                  <>
                                    <Sparkles className="w-3 h-3" /> Copiado!
                                  </>
                                ) : (
                                  <>
                                    <Share2 className="w-3 h-3" /> Compartilhar
                                  </>
                                )}
                              </button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-10 bg-primary-50/30 rounded-3xl border border-primary-100 border-dashed">
                        <Bookmark className="w-8 h-8 text-primary-200 mx-auto mb-3" />
                        <p className="text-sm text-primary-500">Sua coleção de versículos está vazia.</p>
                      </div>
                    )}

                    {favoriteDevotionals.length > 0 && (
                      <div className="space-y-4 pt-6 border-t border-primary-100">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-amber-500" />
                          <h4 className="serif text-xl text-primary-900">Devocionais Salvos</h4>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {favoriteDevotionals.map((fav) => {
                            const dev = DEVOTIONALS.find(d => d.id === fav.devotional_id);
                            if (!dev) return null;
                            return (
                              <div 
                                key={fav.devotional_id}
                                onClick={() => {
                                  setSelectedDevotional(dev);
                                  setActiveTab('devotionals');
                                }}
                                className="bg-white p-5 rounded-2xl border border-primary-100 hover:border-primary-200 transition-all cursor-pointer flex flex-col justify-between group"
                              >
                                <div className="space-y-1">
                                  <div className="flex justify-between items-start">
                                    <span className="text-[9px] font-bold text-primary-400 uppercase tracking-widest">Dia {dev.day}</span>
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleFavoriteDevotional(dev.id);
                                      }}
                                      className="text-amber-500"
                                    >
                                      <Bookmark className="w-3 h-3 fill-current" />
                                    </button>
                                  </div>
                                  <h5 className="serif text-base text-primary-900 group-hover:text-primary-600 transition-colors">{dev.title}</h5>
                                </div>
                                <p className="text-[10px] text-primary-400 mt-2 italic">— {dev.verse.reference}</p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="bg-white p-10 rounded-[2.5rem] border border-primary-100 shadow-sm space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="serif text-2xl text-primary-900">Assinatura Premium</h3>
                      <Crown className={cn("w-6 h-6", user.is_premium ? "text-amber-500" : "text-primary-200")} />
                    </div>
                    
                    {user.is_premium ? (
                      <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 space-y-2">
                        <p className="text-amber-900 font-bold">Você é um membro Premium!</p>
                        <p className="text-amber-700 text-sm">Obrigado por apoiar este ministério. Você tem acesso ilimitado a todo o conteúdo.</p>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <p className="text-sm text-primary-600 leading-relaxed">
                          Desbloqueie jornadas exclusivas, devocionais profundos e apoie o crescimento da nossa comunidade.
                        </p>
                        <ul className="space-y-2">
                          {['Acesso a todas as Jornadas de Cura', 'Devocionais exclusivos', 'Selo Premium no perfil', 'Apoio ao projeto'].map(item => (
                            <li key={item} className="flex items-center gap-2 text-xs text-primary-700">
                              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> {item}
                            </li>
                          ))}
                        </ul>
                        <button 
                          onClick={handleCheckout}
                          disabled={checkoutLoading}
                          className="w-full bg-amber-500 text-white py-4 rounded-2xl font-bold hover:bg-amber-600 transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                          {checkoutLoading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          ) : (
                            <><Crown className="w-4 h-4" /> Assinar por R$ 29,90</>
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="bg-white p-10 rounded-[2.5rem] border border-primary-100 shadow-sm space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="serif text-2xl text-primary-900">Conselho Personalizado</h3>
                      <Sparkles className="w-6 h-6 text-primary-400" />
                    </div>
                    
                    <p className="text-sm text-primary-600 leading-relaxed">
                      Com base nos seus objetivos de cura registrados acima, Pamela pode oferecer uma palavra de conforto e orientação bíblica.
                    </p>

                    <button 
                      onClick={handleGetAdvice}
                      disabled={adviceLoading || !profileForm.healing_goals.trim()}
                      className="w-full bg-primary-50 text-primary-900 py-4 rounded-2xl font-bold hover:bg-primary-100 transition-all flex items-center justify-center gap-2 border border-primary-100 disabled:opacity-50"
                    >
                      {adviceLoading ? (
                        <div className="w-5 h-5 border-2 border-primary-900/30 border-t-primary-900 rounded-full animate-spin" />
                      ) : (
                        <><Sparkles className="w-4 h-4" /> Receber Conselho da IA</>
                      )}
                    </button>

                    <AnimatePresence>
                      {aiAdvice && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-6 bg-primary-50/50 rounded-2xl border border-primary-100 relative"
                        >
                          <Quote className="absolute top-4 right-4 w-8 h-8 text-primary-100" />
                          <div className="prose prose-sm prose-primary max-w-none">
                            <Markdown>{aiAdvice}</Markdown>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="bg-red-50/50 p-8 rounded-[2rem] border border-red-100 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="text-center md:text-left space-y-1">
                    <p className="text-lg font-bold text-red-900 serif">Zona de Perigo</p>
                    <p className="text-sm text-red-600/80">Deseja encerrar sua sessão neste dispositivo?</p>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="w-full md:w-auto bg-white text-red-600 border-2 border-red-100 px-10 py-4 rounded-2xl font-bold hover:bg-red-600 hover:text-white hover:border-red-600 transition-all flex items-center justify-center gap-3 shadow-sm"
                  >
                    <LogOut className="w-5 h-5" /> Sair da Conta
                  </button>
                </div>

                {user?.role === 'admin' && (
                  <div className="pt-12 border-t border-primary-100">
                    <AdminDashboard />
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Footer */}
      <footer className="p-10 pb-32 md:pb-10 border-t border-primary-200 text-center space-y-4 bg-white">
        <p className="serif text-xl text-primary-900 italic">"Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei."</p>
        <p className="text-xs text-primary-500 uppercase tracking-widest">© 2024 Refúgio de Cura • Feito com amor e fé</p>
      </footer>

      {/* Auth Modals */}
      <AnimatePresence>
        {authModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-primary-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden relative"
            >
              <button 
                onClick={() => {
                  setAuthModal(null);
                  setAuthError('');
                  setAuthForm({ email: '', password: '', name: '' });
                }}
                className="absolute top-6 right-6 text-primary-300 hover:text-primary-900 transition-colors"
              >
                <ChevronDown className="w-6 h-6 rotate-90" />
              </button>

              <div className="p-10 space-y-8">
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 bg-primary-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
                    {authModal === 'login' ? (
                      <Lock className="w-8 h-8 text-primary-600" />
                    ) : (
                      <UserPlus className="w-8 h-8 text-primary-600" />
                    )}
                  </div>
                  <h3 className="serif text-3xl text-primary-900">
                    {authModal === 'login' ? 'Bem-vinda de volta' : 'Crie sua conta'}
                  </h3>
                  <p className="text-primary-500 text-sm">
                    {authModal === 'login' ? 'Entre para continuar sua jornada de cura.' : 'Junte-se a nós nesta caminhada de fé.'}
                  </p>
                </div>

                <form onSubmit={handleAuth} className="space-y-4">
                  {authModal === 'register' && (
                    <div className="space-y-1">
                      <div className="relative">
                        <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400" />
                        <input 
                          type="text" 
                          placeholder="Seu nome completo"
                          required
                          value={authForm.name}
                          onChange={e => setAuthForm({...authForm, name: e.target.value})}
                          className="w-full bg-primary-50 border border-primary-100 rounded-2xl pl-12 pr-4 py-4 text-sm focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                        />
                      </div>
                    </div>
                  )}
                  
                  <div className="space-y-1">
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400" />
                      <input 
                        type="email" 
                        placeholder="E-mail"
                        required
                        value={authForm.email}
                        onChange={e => setAuthForm({...authForm, email: e.target.value})}
                        className="w-full bg-primary-50 border border-primary-100 rounded-2xl pl-12 pr-4 py-4 text-sm focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400" />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        placeholder="Senha"
                        required
                        value={authForm.password}
                        onChange={e => setAuthForm({...authForm, password: e.target.value})}
                        className="w-full bg-primary-50 border border-primary-100 rounded-2xl pl-12 pr-12 py-4 text-sm focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-400 hover:text-primary-600 transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {authModal === 'register' && (
                      <p className="text-[10px] text-primary-400 ml-1">Mínimo de 6 caracteres</p>
                    )}
                  </div>

                  {authError && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-red-50 border border-red-100 p-3 rounded-xl flex items-center gap-2 text-red-600 text-xs"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      {authError}
                    </motion.div>
                  )}

                  <button 
                    type="submit"
                    disabled={authLoading}
                    className="w-full bg-primary-900 text-white py-4 rounded-2xl font-bold hover:bg-primary-800 transition-all shadow-lg shadow-primary-900/20 disabled:opacity-50 flex justify-center items-center gap-2 active:scale-[0.98]"
                  >
                    {authLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      authModal === 'login' ? 'Entrar no Refúgio' : 'Começar minha Jornada'
                    )}
                  </button>
                </form>

                <div className="pt-4 border-t border-primary-50 text-center space-y-4">
                  <button 
                    onClick={() => {
                      setAuthModal(authModal === 'login' ? 'register' : 'login');
                      setAuthError('');
                    }}
                    className="text-sm text-primary-600 hover:text-primary-900 font-medium transition-colors"
                  >
                    {authModal === 'login' ? 'Não tem uma conta? Cadastre-se' : 'Já tem uma conta? Entre'}
                  </button>
                  
                  <p className="text-[10px] text-primary-300 uppercase tracking-widest leading-relaxed">
                    Ao continuar, você concorda com nossos<br/>termos de acolhimento e privacidade.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Direct Message Chat Modal */}
      {activeConversation && (
        <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-0 md:p-6 bg-primary-900/40 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-primary-50 w-full max-w-2xl h-[90vh] md:h-[80vh] rounded-t-[2rem] md:rounded-[2rem] shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="p-6 border-bottom border-primary-200 flex justify-between items-center bg-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-2xl flex items-center justify-center text-primary-600 font-bold overflow-hidden">
                  {activeConversation.photo_url ? (
                    <img src={activeConversation.photo_url} alt={activeConversation.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    activeConversation.name[0]
                  )}
                </div>
                <div>
                  <h3 className="serif text-lg font-semibold text-primary-900">{activeConversation.name}</h3>
                  <p className="text-[10px] text-primary-400 uppercase tracking-widest font-bold">Conversa Direta</p>
                </div>
              </div>
              <button 
                onClick={() => setActiveConversation(null)}
                className="text-primary-400 hover:text-primary-900 transition-colors p-2"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-primary-50/50">
              {directMessages.map((msg, i) => (
                <div key={i} className={cn("flex flex-col", msg.sender_id === user?.id ? "items-end" : "items-start")}>
                  <div className={cn(
                    "max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm",
                    msg.sender_id === user?.id 
                      ? "bg-primary-900 text-white rounded-tr-none" 
                      : "bg-white border border-primary-100 text-primary-900 rounded-tl-none"
                  )}>
                    {msg.content}
                  </div>
                  <span className="text-[9px] text-primary-400 mt-1 px-1">
                    {format(new Date(msg.created_at), 'HH:mm', { locale: ptBR })}
                    {msg.sender_id === user?.id && (
                      <span className="ml-1">
                        {msg.is_read ? '• Visualizada' : '• Enviada'}
                      </span>
                    )}
                  </span>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleSendDirectMessage} className="p-4 bg-white border-t border-primary-100 flex gap-2">
              <input 
                type="text" 
                value={dmInput}
                onChange={(e) => setDmInput(e.target.value)}
                placeholder="Escreva sua mensagem..."
                className="flex-1 bg-primary-50 border-none rounded-full px-6 py-3 text-sm focus:ring-2 focus:ring-primary-200 outline-none"
              />
              <button 
                type="submit"
                disabled={dmLoading || !dmInput.trim()}
                className="w-12 h-12 bg-primary-900 text-white rounded-full flex items-center justify-center hover:bg-primary-800 transition-colors disabled:opacity-50"
              >
                {dmLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <ArrowRight className="w-5 h-5" />
                )}
              </button>
            </form>
          </motion.div>
        </div>
      )}

      {/* Chat Modal */}
      {chatOpen && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6 bg-primary-900/40 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-primary-50 w-full max-w-2xl h-[90vh] md:h-[80vh] rounded-t-[2rem] md:rounded-[2rem] shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="p-6 border-bottom border-primary-200 flex justify-between items-center bg-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <MessageCircle className="text-primary-600 w-5 h-5" />
                </div>
                <div>
                  <h3 className="serif text-lg font-semibold text-primary-900">Pamela - Conselheira Bíblica</h3>
                  <p className="text-xs text-green-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-600 rounded-full animate-pulse" /> Online agora
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setChatOpen(false)}
                className="text-primary-400 hover:text-primary-900 transition-colors p-2"
              >
                Fechar
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.length === 0 && (
                <div className="text-center py-10 space-y-4">
                  <p className="text-primary-500 italic">"Como posso orar por você hoje?"</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {['Estou me sentindo ansiosa', 'Preciso de perdão', 'Me sinto sozinha', 'Perdi alguém querido'].map(hint => (
                      <button 
                        key={hint}
                        onClick={() => setInput(hint)}
                        className="text-xs bg-white border border-primary-200 px-3 py-2 rounded-full hover:bg-primary-100 transition-colors"
                      >
                        {hint}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((msg, i) => (
                <div key={i} className={cn("flex", msg.role === 'user' ? "justify-end" : "justify-start")}>
                  <div className={cn(
                    "max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed",
                    msg.role === 'user' 
                      ? "bg-primary-600 text-white rounded-tr-none" 
                      : "bg-white border border-primary-100 text-primary-900 rounded-tl-none shadow-sm"
                  )}>
                    <div className="markdown-body">
                      <Markdown>{msg.text}</Markdown>
                    </div>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-primary-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                    <span className="w-1.5 h-1.5 bg-primary-300 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-primary-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-primary-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-primary-100 flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escreva sua mensagem..."
                className="flex-1 bg-primary-50 border-none rounded-full px-6 py-3 text-sm focus:ring-2 focus:ring-primary-200 outline-none"
              />
              <button 
                type="submit"
                disabled={loading || !input.trim()}
                className="w-12 h-12 bg-primary-900 text-white rounded-full flex items-center justify-center hover:bg-primary-800 transition-colors disabled:opacity-50"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
