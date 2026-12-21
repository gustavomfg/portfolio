/**
 * Todo o texto do site fica aqui, na voz do Gustavo.
 * Nenhum número foi inventado: cada um vem do repositório indicado no comentário de cada projeto.
 */

export type Accent = "mauve" | "pink" | "teal" | "blue" | "peach";

export interface Link {
  label: string;
  href: string;
}

export interface Project {
  /** âncora da seção */
  id: string;
  name: string;
  /** nome antigo: aparece uma vez só, onde ele é visível (legenda do vídeo) ou junto do link do repositório */
  formerNote: string;
  accent: Accent;
  kicker: string;
  title: string;
  lede: string;
  status: string;
  stack: readonly string[];
  /** frases curtas, em primeira pessoa */
  points: readonly string[];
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
  badge: "22 anos · procurando o primeiro emprego em TI",
  title: ["Gustavo", "Maquias"],
  lede:
    "Estudo Análise e Desenvolvimento de Sistemas na UniFil e topo estágio, vaga júnior ou suporte técnico, em qualquer área de TI. Ainda não tenho experiência formal. O que mostro aqui são projetos que fiz por conta própria e uso no meu computador.",
  primary: { label: "Ver os projetos", href: "#projetos" },
  secondary: { label: "Currículo em PDF", href: site.cv },
  contactLead: "Ou fale comigo direto:",
} as const;

export const projects: readonly Project[] = [
  {
    // fonte: ~/Documentos/NOCT (README.pt-BR.md, crates/, release rust-v0.1.0 no GitHub)
    id: "lume",
    name: "Lume",
    formerNote: "Antes se chamava NOCT, nome que o repositório ainda usa.",
    // lume é fogo, luz: a cor própria do projeto, separada do roxo do site
    accent: "peach",
    kicker: "Um app desktop para programar com IA sem perder o controle.",
    title: "Uma mudança por vez, e dá para desfazer.",
    lede:
      "Uso o modelo de IA que eu escolher para entender e mudar meus projetos. Nenhum arquivo muda sem a minha aprovação.",
    status:
      "A versão 0.1.0 em Rust saiu como pré-lançamento em 26 de novembro de 2026, com instaladores para Linux, Windows e macOS.",
    stack: ["Rust", "Tauri 2", "Leptos", "WebAssembly", "SQLite"],
    points: [
      "Comecei em Electron e cheguei à versão 1.0.5. Depois reescrevi tudo em Rust, com Tauri 2 e a interface em Leptos compilada para WebAssembly.",
      "A chave da API fica num cofre cifrado. A interface nunca lê a chave de volta.",
      "Os dados ficam no meu computador. Uso SQLite, com 32 migrações e backup.",
      "Testo nos três sistemas. O CI roda em Linux, Windows e macOS, com mais de 900 testes em Rust.",
    ],
    repo: { label: "Ver o código no GitHub", href: "https://github.com/gustavomfg/NOCT" },
  },
  {
    // fonte: ~/Documentos/UMBRA (README.md, DESIGN.md, CHANGELOG.md)
    id: "limiar",
    name: "Limiar",
    formerNote: "Antes se chamava UMBRA.",
    accent: "pink",
    kicker: "A tela de login do meu Linux.",
    title: "O relógio é a janela.",
    lede:
      "O fundo fica desfocado, e só os números do relógio mostram a imagem nítida. Quando a senha está certa, o relógio cresce e o vidro some.",
    status: "Versão 1.0. Uso todo dia.",
    stack: ["QML", "Quickshell", "C++", "greetd", "PAM"],
    points: [
      "Usa o login de verdade do sistema. Autentica pelo greetd e pelo PAM, com aviso de senha errada e de conta bloqueada.",
      // \u2060 (word joiner) segura o "C++" numa linha só no celular
      "A tela não pisca preta. Um módulo em C\u2060+\u2060+ espera o compositor mostrar o último frame antes de abrir a sessão.",
      "Funciona só com o teclado. Tem aviso de Caps Lock e opção de movimento reduzido.",
      "Uma atualização não me deixa sem login. Se o Qt quebrar o módulo, ele é recompilado; se falhar de novo, sobra o login em modo texto.",
    ],
    repo: { label: "Ver o código no GitHub", href: "https://github.com/gustavomfg/UMBRA" },
  },
  {
    // fonte: ~/Documentos/prototype-u01 (README.md, pom.xml, src/, testes/)
    id: "eco",
    name: "Eco",
    formerNote: "Antes se chamava Ultron. O repositório é o prototype-u01.",
    accent: "teal",
    kicker: "Um agente de IA que mora no meu computador.",
    title: "Cada comando roda isolado.",
    lede:
      "O Eco conversa comigo, lembra do que falamos e pode mexer no meu Linux: abrir apps, ler arquivos, rodar comandos. Mas só age depois que eu permito, e cada ação roda isolada.",
    status: "É um protótipo, em desenvolvimento.",
    stack: ["Java 27", "Maven", "SQLite", "Quickshell", "bubblewrap"],
    points: [
      "Ele lembra do que falamos. A cada 8 mensagens, a conversa vira memórias curtas, guardadas em SQLite.",
      "De tempos em tempos ele reescreve o que pensa. Cada versão fica salva e pode ser revertida.",
      "Os comandos não veem minhas credenciais. Rodam com bubblewrap e Landlock, e as conexões TCP só saem pelas portas 80, 443 e 53.",
      "Escrevi um script que tenta fugir da jaula e ler o token da interface. O teste falha se ele conseguir.",
    ],
    repo: { label: "Ver o código no GitHub", href: "https://github.com/gustavomfg/prototype-u01" },
  },
  {
    // fonte: repositório privado (só leitura). Sem link e sem nome de repositório.
    id: "aceno",
    name: "Aceno",
    formerNote: "Antes se chamava controle por gestos.",
    accent: "blue",
    kicker: "Mouse e teclado pela webcam.",
    title: "Um gesto vale um clique.",
    lede:
      "Movo o cursor, clico, troco de área de trabalho e digito só com as mãos na frente da webcam. O programa acha 21 pontos em cada mão e transforma os gestos em eventos de um mouse e de um teclado virtuais.",
    status: "Protótipo que roda só no meu computador. O código é privado.",
    stack: ["Python", "MediaPipe", "uinput", "Hyprland"],
    points: [],
  },
];

/**
 * Uma linha de prova por projeto no índice do topo, tirada do status e dos pontos de cada um (sem número novo).
 * O recrutador lê o resumo das provas antes de rolar.
 */
export const heroProof: Readonly<Record<string, string>> = {
  lume: "Versão 0.1.0 em pré-lançamento, com instaladores para Linux, Windows e macOS.",
  limiar: "Versão 1.0. Uso todo dia.",
  eco: "Protótipo em desenvolvimento. Cada comando roda isolado.",
  aceno: "Protótipo que roda só no meu computador. O código é privado.",
};

/** O projeto que o índice do topo marca como destaque (o mesmo capítulo `featured` da página). */
export const heroFeatured = { id: "eco", label: "em destaque" } as const;

/** Linha discreta entre o último projeto e o Sobre, para quem já viu o bastante. */
export const midContact = {
  lead: "Quer conversar?",
  mail: "Me manda um e-mail",
  or: "ou",
  cv: "baixa o currículo",
} as const;

/** Passos do pedido de permissão do Eco (tools/Gate.java e interface/Hud.qml). */
export const ecoFlow = [
  { step: "Pedido", text: "O agente diz o que quer fazer e por quê." },
  { step: "Botões travados", text: "Os botões ficam apagados por 0,8 s, para nada digitado sem querer decidir por mim." },
  { step: "Comando exato", text: "O cartão mostra o comando completo e o que ele pode acessar." },
  { step: "Decisão", text: "Permitir ou Negar, só com o mouse. Sem resposta em 60 s, é negado." },
] as const;

export const about = {
  title: "Sobre mim",
  paragraphs: [
    "Aprendo construindo coisas que eu mesmo uso: a tela de login do meu Linux, o agente que conversa comigo, o app onde reviso código. Gosto de entender como o sistema funciona por baixo e de deixar tudo testado.",
  ],
  facts: [
    { label: "Formação", value: "ADS na UniFil, de 2025 a 2028" },
    { label: "Certificação", value: "Fundamentos do GitHub, DataCamp, 2026" },
    { label: "Procuro", value: "Estágio, vaga júnior ou suporte técnico" },
  ],
  languages: ["Rust", "Java", "Python", "TypeScript", "QML"],
  tools: ["SQLite", "Linux", "Git"],
} as const;

export const contact = {
  title: "Fala comigo.",
  lede: "Respondo por e-mail ou pelo LinkedIn. O currículo está em PDF.",
} as const;
