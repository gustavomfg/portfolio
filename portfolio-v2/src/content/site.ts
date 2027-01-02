/**
 * Todo o texto do site fica aqui, na voz do Gustavo.
 * Nenhum número foi inventado: cada um vem do repositório indicado no comentário de cada projeto.
 */

export interface Link {
  label: string;
  href: string;
}

export interface Project {
  /** âncora da seção */
  id: string;
  name: string;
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
} as const;

export const projects: readonly Project[] = [
  {
    // fonte: ~/Documentos/Lume (README.pt-BR.md, crates/, release lume-v0.2.0 no GitHub)
    id: "lume",
    name: "Lume",
    kicker: "Um app desktop para programar com IA sem perder o controle.",
    title: "Uma mudança por vez, e dá para desfazer.",
    lede:
      "Uso o modelo de IA que eu escolher para entender e mudar meus projetos. Nenhum arquivo muda sem a minha aprovação.",
    status:
      "A versão 0.2.0 em Rust saiu como pré-lançamento em 23 de dezembro de 2026, com instaladores para Linux, Windows e macOS.",
    stack: ["Rust", "Tauri 2", "Leptos", "WebAssembly", "SQLite"],
    points: [
      "Comecei em Electron e cheguei à versão 1.0.5. Depois reescrevi tudo em Rust, com Tauri 2 e a interface em Leptos compilada para WebAssembly.",
      "A chave da API fica num cofre cifrado. A interface nunca lê a chave de volta.",
      "Os dados ficam no meu computador. Uso SQLite, com backup.",
      "Testo nos três sistemas. O CI roda em Linux, Windows e macOS, com mais de 900 testes em Rust.",
    ],
    repo: { label: "Ver o código no GitHub", href: "https://github.com/gustavomfg/Lume" },
  },
  {
    // fonte: ~/Documentos/Limiar (README.md, DESIGN.md, CHANGELOG.md)
    id: "limiar",
    name: "Limiar",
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
    repo: { label: "Ver o código no GitHub", href: "https://github.com/gustavomfg/Limiar" },
  },
  {
    // fonte: ~/Documentos/Eco (README.md, pom.xml, src/, ensaios/)
    id: "eco",
    name: "Eco",
    kicker: "Um quadro infinito para estudos e projetos.",
    title: "Cada cartão é um arquivo.",
    lede:
      "Escrevo em cartões, desenho e ligo as ideias com setas. Depois seleciono alguns cartões e pergunto à IA sobre eles, e cada trecho que ela cita é conferido no texto.",
    status:
      "Versão 0.1.0, em desenvolvimento. Antes o Eco era um agente de IA; em dezembro de 2026 recomecei como quadro, e o código antigo está na tag eco-agente.",
    stack: ["Java 27", "JavaFX", "Maven", "API do Gemini"],
    points: [
      "Meus textos não ficam presos no app. Cada cartão é um arquivo Markdown numa pasta comum, e os desenhos ficam em SVG.",
      "A IA só recebe o que eu selecionei. Se um trecho citado não existe no cartão, aquela parte da resposta aparece como “sem fonte”.",
      "Cada quadro pode ir para um repositório privado no GitHub. Se ele mudou nos dois lugares, a outra versão vem como um quadro separado.",
      "As chaves ficam no cofre de senhas do sistema. Os testes rodam sem abrir janela e sem tocar nos meus quadros.",
    ],
    repo: { label: "Ver o código no GitHub", href: "https://github.com/gustavomfg/Eco" },
  },
  {
    // fonte: repositório privado (só leitura). Sem link e sem nome de repositório.
    id: "aceno",
    name: "Aceno",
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
  lume: "Versão 0.2.0 em pré-lançamento, com instaladores para Linux, Windows e macOS.",
  limiar: "Versão 1.0. Uso todo dia.",
  eco: "Versão 0.1.0, em desenvolvimento. Cada cartão é um arquivo Markdown.",
  aceno: "Protótipo que roda só no meu computador. O código é privado.",
};

/** O projeto que o índice do topo marca como destaque (o mesmo capítulo `featured` da página). */
export const heroFeatured = { id: "eco", label: "em destaque" } as const;

/** Os três passos do Eco, um por captura (docs/ do repositório do Eco). */
export const ecoFlow = [
  {
    step: "Escrever",
    text: "Dois cliques criam um cartão. Dá para desenhar e escrever solto em volta dele.",
    alt: "Eco no tema escuro: cartões sobre fotossíntese, um sol desenhado à mão e uma fórmula dentro de um retângulo.",
  },
  {
    step: "Ligar",
    text: "A seta gruda no cartão e acompanha quando ele se move.",
    alt: "O mesmo quadro no tema claro: setas ligam o cartão Fotossíntese aos cartões Fase clara e Ciclo de Calvin.",
  },
  {
    step: "Perguntar",
    text: "O painel mostra o que vai ser enviado e, na resposta, o trecho de onde saiu cada parte. A resposta da imagem é um exemplo.",
    alt: "Painel da IA ao lado do quadro: dois cartões selecionados, a pergunta “Como as duas fases se ligam?” e uma resposta de exemplo com o trecho de cada cartão.",
  },
] as const;

export const about = {
  title: "Sobre mim",
  paragraphs: [
    "Aprendo construindo coisas que eu mesmo uso: a tela de login do meu Linux, o app onde reviso código. Gosto de entender como o sistema funciona por baixo e de deixar tudo testado.",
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
