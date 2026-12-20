/**
 * Todo o texto do site fica aqui.
 *
 * PROVISÓRIO: o Figma (home e "Roteiro de scroll") não pôde ser lido, porque a API bateu no limite do
 * plano. Estes textos foram escritos a partir do código de cada projeto e devem ser trocados pelos do
 * Figma. Nenhum número aqui foi inventado: cada um vem do repositório indicado no comentário.
 */

export type Accent = "mauve" | "pink" | "teal" | "blue";

export interface Link {
  label: string;
  href: string;
}

export interface Project {
  /** âncora da seção */
  id: string;
  number: string;
  name: string;
  /** nome antigo e onde ele ainda aparece (ajuda quem for ao GitHub) */
  formerNote: string;
  accent: Accent;
  kicker: string;
  title: string;
  lede: string;
  status: string;
  stack: readonly string[];
  facts: readonly { title: string; text: string }[];
  repo?: Link;
}

export const site = {
  brand: "gustavo.mfg",
  name: "Gustavo Maquias",
  url: "https://portfoliogustavomfg.vercel.app",
  title: "Gustavo Maquias · gustavo.mfg",
  description:
    "Estudante de ADS na UniFil procurando o primeiro emprego em TI: estágio, vaga júnior ou suporte. Projetos feitos por conta própria em Rust, Java, QML e Python.",
  email: "gustavomfgdev@gmail.com",
  github: "https://github.com/gustavomfg",
  linkedin: "https://www.linkedin.com/in/gustavomfg",
  cv: "/curriculo-gustavo-maquias.pdf",
} as const;

export const nav: readonly Link[] = [
  { label: "Projetos", href: "#projetos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export const hero = {
  eyebrow: "Gustavo, 22 anos · Análise e Desenvolvimento de Sistemas na UniFil",
  title: ["Aprendo", "construindo."],
  lede:
    "Procuro meu primeiro emprego em TI: estágio, vaga júnior ou suporte técnico. Ainda não tenho experiência formal. O que mostro aqui são projetos que fiz por conta própria.",
  primary: { label: "Ver os projetos", href: "#projetos" },
  secondary: { label: "Currículo em PDF", href: site.cv },
} as const;

export const projects: readonly Project[] = [
  {
    // fonte: ~/Documentos/NOCT (README.pt-BR.md, CHANGELOG.md, crates/)
    id: "lume",
    number: "01",
    name: "Lume",
    formerNote: "Antes NOCT · o repositório ainda se chama NOCT",
    accent: "mauve",
    kicker: "Workspace de engenharia com IA",
    title: "A IA propõe. Você aprova.",
    lede:
      "Um app desktop para entender e evoluir projetos com o modelo de IA que você escolher. Nenhum arquivo muda sem a sua aprovação, uma alteração por vez.",
    status: "Reescrita em Rust · em desenvolvimento",
    stack: ["Rust", "Tauri 2", "Leptos", "WebAssembly", "SQLite"],
    facts: [
      {
        title: "Revisar, Construir, Documentar",
        text: "O chat responde sobre o projeto. As mudanças propostas esperam em Construir ou Documentar até serem aprovadas, com desfazer.",
      },
      {
        title: "Reescrito do zero",
        text: "Chegou à versão 1.0.5 em Electron e foi reescrito em Rust: shell Tauri 2 e interface Leptos compilada para WebAssembly.",
      },
      {
        title: "Dados locais, chave no cofre",
        text: "SQLite com 32 migrações e backups. A chave do provedor fica num cofre cifrado; a interface nunca a lê de volta.",
      },
      {
        title: "Testado em três sistemas",
        text: "CI em Linux, Windows e macOS, com mais de 900 testes em Rust, cargo deny e cargo audit.",
      },
    ],
    repo: { label: "Código no GitHub (repositório NOCT)", href: "https://github.com/gustavomfg/NOCT" },
  },
  {
    // fonte: ~/Documentos/UMBRA (README.md, DESIGN.md, CHANGELOG.md)
    id: "limiar",
    number: "02",
    name: "Limiar",
    formerNote: "Antes UMBRA · o repositório ainda se chama UMBRA",
    accent: "pink",
    kicker: "Tela de login para Linux",
    title: "O relógio é a janela.",
    lede:
      "Uma tela de login para sessões Wayland. O fundo fica desfocado, e só os números do relógio mostram a imagem nítida. Ao entrar, o relógio cresce e o vidro se dissolve.",
    status: "Versão 1.0 · em uso diário no meu computador",
    stack: ["QML", "Quickshell", "C++", "greetd", "PAM"],
    facts: [
      {
        title: "Login de verdade",
        text: "Autentica pelo greetd e pelo PAM do sistema, com mensagens de erro e de conta bloqueada.",
      },
      {
        title: "Sem frame preto",
        text: "Um módulo em C++ confirma que o compositor mostrou o último frame antes de pedir a sessão.",
      },
      {
        title: "Feito para teclado",
        text: "Menus com setas, Home e End, foco visível, aviso de Caps Lock e opção de movimento reduzido.",
      },
      {
        title: "Recuperação segura",
        text: "Se uma atualização do Qt quebrar o módulo, ele é recompilado; se falhar, sobra o login em modo texto.",
      },
    ],
    repo: { label: "Código no GitHub (repositório UMBRA)", href: "https://github.com/gustavomfg/UMBRA" },
  },
  {
    // fonte: ~/Documentos/prototype-u01 (README.md, pom.xml, src/, testes/)
    id: "eco",
    number: "03",
    name: "Eco",
    formerNote: "Antes Ultron · repositório prototype-u01",
    accent: "teal",
    kicker: "Agente pessoal de IA, em Java",
    title: "Ele pede. Eu decido.",
    lede:
      "Um agente com memória que conversa comigo e pode agir no meu Linux: abrir apps, ler arquivos, rodar comandos. Mas só depois que eu permito, e sempre isolado.",
    status: "Protótipo em Java 27 · em desenvolvimento",
    stack: ["Java 27", "Maven", "SQLite", "Quickshell", "bubblewrap"],
    facts: [
      {
        title: "Memória que se resume",
        text: "A cada 8 mensagens, o modelo transforma a conversa em memórias curtas, guardadas em SQLite.",
      },
      {
        title: "Reflexão com histórico",
        text: "De tempos em tempos ele reescreve o que pensa. Cada versão fica salva e pode ser revertida.",
      },
      {
        title: "Jaula para cada ação",
        text: "Comandos rodam com bubblewrap e Landlock: credenciais ocultas e rede só nas portas 80, 443 e 53.",
      },
      {
        title: "Testes de fuga",
        text: "Um script tenta escapar das jaulas e ler o token da interface. Ele falha se alguma porta abrir.",
      },
    ],
    repo: {
      label: "Código no GitHub (repositório prototype-u01)",
      href: "https://github.com/gustavomfg/prototype-u01",
    },
  },
  {
    // fonte: repositório privado (só leitura). Sem link e sem nome de repositório.
    id: "aceno",
    number: "04",
    name: "Aceno",
    formerNote: "Antes “controle por gestos” · código privado",
    accent: "blue",
    kicker: "O computador pela webcam",
    title: "Um gesto vale um clique.",
    lede:
      "Mouse, troca de área de trabalho e digitação com as mãos, no Hyprland. O MediaPipe acompanha 21 pontos de cada mão e o programa envia os eventos por um mouse e um teclado virtuais.",
    status: "Protótipo · só no meu computador · código privado",
    stack: ["Python", "MediaPipe", "uinput", "Hyprland"],
    facts: [
      {
        title: "Pinça para clicar",
        text: "O indicador move o cursor. Polegar com indicador clica e arrasta; polegar com médio abre o clique direito.",
      },
      {
        title: "Mão aberta para trocar",
        text: "Deslizar a mão aberta para os lados troca de área de trabalho ou de aba.",
      },
      {
        title: "Teclado no ar",
        text: "Com as duas mãos, um teclado na tela digita ao juntar os dedos ou ao parar sobre a tecla.",
      },
      {
        title: "Começa desarmado",
        text: "Nada é enviado antes de apertar espaço, e o punho fechado pausa tudo.",
      },
    ],
  },
];

/** Passos do pedido de permissão do Eco (tools/Gate.java e interface/Hud.qml). */
export const ecoFlow = [
  { step: "Pedido", text: "O agente diz o que quer fazer e por quê." },
  { step: "Comando exato", text: "O cartão mostra o comando completo e as regras da jaula." },
  { step: "Armando", text: "Os botões ficam apagados por 0,8 s. Nada digitado decide." },
  { step: "Decisão", text: "Permitir ou Negar, só com o mouse. Sem resposta em 60 s, é negado." },
] as const;

export const about = {
  title: "Sobre mim",
  paragraphs: [
    "Sou o Gustavo, tenho 22 anos e estudo Análise e Desenvolvimento de Sistemas na UniFil, de 2025 a 2028.",
    "Aprendo construindo coisas que eu mesmo uso: a tela de login do meu Linux, o agente que conversa comigo, o app onde reviso código. Gosto de entender como o sistema funciona por baixo e de deixar tudo testado.",
    "Quero começar na área de tecnologia. Pode ser desenvolvimento, suporte técnico ou outra área de TI.",
  ],
  facts: [
    { label: "Formação", value: "ADS · UniFil · 2025–2028" },
    { label: "Certificação", value: "Fundamentos do GitHub · DataCamp · 2026" },
    { label: "Procuro", value: "Estágio, vaga júnior ou suporte técnico" },
  ],
  stack: ["Rust", "Java", "Python", "TypeScript", "QML", "SQLite", "Linux", "Git"],
} as const;

export const contact = {
  title: "Vamos conversar.",
  lede: "Respondo por e-mail ou pelo LinkedIn. O currículo está em PDF.",
} as const;
