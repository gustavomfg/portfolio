import type { NavItem, Project, TechnicalProfileItem } from "@/types/portfolio";

export const NAV_ITEMS = [
  { label: "Projetos", href: "#projetos" },
  { label: "Perfil", href: "#perfil" },
  { label: "Contato", href: "#contato" },
] as const satisfies readonly NavItem[];

export const TECHNICAL_PROFILE = [
  { label: "Formação", value: "ADS · UniFil (2025–2028)" },
  { label: "Rust", value: "NOCT e o BATTY" },
  { label: "Java", value: "Ultron, um agente pessoal de IA" },
  { label: "Python", value: "Controle do computador por gestos" },
  { label: "Linux", value: "UMBRA em QML e GLSL, integrado ao greetd e ao PAM" },
  { label: "Certificação", value: "Fundamentos do GitHub · DataCamp (2026)" },
] as const satisfies readonly TechnicalProfileItem[];

export const PROJECTS = [
  {
    id: "01",
    key: "studio",
    name: "NOCT",
    role: "Workspace local-first de engenharia assistida por IA",
    status: "Reescrita em Rust · em desenvolvimento",
    description:
      "Workspace desktop para entender, revisar e evoluir projetos com o modelo de IA que você escolher. Depois de chegar à v1.0.5 em Electron, foi reescrito em Rust: shell Tauri 2, persistência em SQLite e interface em Leptos compilada para WebAssembly.",
    tags: ["Rust", "Tauri 2", "Leptos", "SQLite"],
    problem:
      "Permitir que a IA trabalhe com o contexto real do projeto em vez de prompts isolados, sem que nada mude nos arquivos sem a aprovação de quem desenvolve.",
    highlights: [
      "Workspace Cargo com seis crates: shell, contratos do produto, SQLite, cofre de credenciais, worker de rollback e interface",
      "SQLite com 32 migrações, backups, snapshots de recuperação e escrita atômica",
      "Chave do provedor em um cofre cifrado, com a chave-mestra no repositório de credenciais do sistema operacional",
      "Transporte só por HTTPS, sem redirecionamentos, com checagem de cada endereço resolvido e limites de tamanho e tempo",
      "Mudanças propostas pela IA esperam em Construir ou Documentar até serem aprovadas uma a uma, com desfazer",
      "CI em Linux, Windows e macOS, com cargo deny, cargo audit e mais de 800 testes em Rust",
    ],
    links: [
      {
        label: "Ver código-fonte",
        href: "https://github.com/gustavomfg/NOCT",
        type: "source",
      },
    ],
    accent: "violet",
  },
  {
    id: "02",
    key: "greeter",
    name: "UMBRA",
    role: "Tela de login Wayland para Linux",
    status: "v1.0.0 · em uso diário",
    description:
      "Greeter para sessões Wayland, construído com Quickshell, QML e GLSL e integrado ao greetd e ao PAM. Empacotado para Arch Linux, validado em máquina virtual e em uso diário no meu sistema.",
    tags: ["QML", "Quickshell", "GLSL", "Linux"],
    image: "/umbra/umbra-auth.webp",
    imageAlt: "Tela de autenticação do UMBRA com a saudação, o campo de senha e a sessão Hyprland à esquerda e um planeta com anéis em violeta sobre fundo preto.",
    problem:
      "Substituir o gerenciador de login por uma interface própria sem abrir mão da autenticação real do sistema, da escolha de sessões e de uma recuperação segura.",
    highlights: [
      "Autenticação real pelo greetd e pelo PAM da distribuição, com mensagens de erro e de bloqueio da conta",
      "Seleção de usuários e de sessões Wayland instaladas, com memória da última escolha",
      "Shader orbital a ~30 fps em repouso, transição animada para a sessão e opção de movimento reduzido",
      "Menus por teclado, indicador de Caps Lock e interface em português ou inglês",
      "Recuperação por login em modo texto quando uma atualização do Qt exige recompilar o módulo",
      "Pacote Arch Linux com hooks do pacman, preview na sessão atual e harness Wayland isolado",
    ],
    links: [
      {
        label: "Ver código-fonte",
        href: "https://github.com/gustavomfg/UMBRA",
        type: "source",
      },
    ],
    accent: "violet",
  },
  {
    id: "03",
    key: "ultron",
    name: "Ultron",
    role: "Agente pessoal de IA em Java",
    status: "Protótipo · em desenvolvimento",
    description:
      "Agente pessoal com memória e personalidade próprias, que usa modelos pelo OpenRouter e vive no meu Linux. Pode abrir aplicativos, ler arquivos e rodar comandos, mas só depois que eu permito.",
    tags: ["Java", "SQLite", "OpenRouter", "Quickshell", "Linux"],
    problem:
      "Dar a um agente a capacidade de agir no computador sem entregar a ele o computador: toda ação precisa de permissão e roda isolada.",
    highlights: [
      "Memória em SQLite: o modelo resume as conversas em memórias curtas sobre mim, o mundo e ele mesmo",
      "Reflexão periódica com histórico de versões que pode ser revertido",
      "Cada ação passa por um pedido de permissão com o comando exato; sem resposta, é negada",
      "Comandos isolados com bubblewrap e Landlock, com as credenciais fora do alcance",
      "Interface em Quickshell com shader próprio: um ícone discreto no canto e uma janela",
    ],
    links: [
      {
        label: "Ver código-fonte",
        href: "https://github.com/gustavomfg/prototype-u01",
        type: "source",
      },
    ],
    accent: "cyan",
  },
  {
    id: "04",
    key: "gesture",
    name: "Controle por gestos",
    role: "O computador controlado pela mão, via webcam",
    status: "Protótipo · só no meu PC",
    description:
      "Mouse, troca de workspace e digitação com as mãos, no Hyprland. O MediaPipe rastreia os dedos e o programa envia os eventos por um mouse e um teclado virtuais.",
    tags: ["Python", "MediaPipe", "uinput", "Hyprland"],
    problem:
      "Usar o computador sem encostar nele, sem que um movimento qualquer da mão vire um clique ou uma tecla por engano.",
    highlights: [
      "Indicador move o cursor; pinça com o polegar clica e arrasta, pinça com o médio abre o clique direito",
      "Mão aberta deslizando para os lados troca de workspace ou de aba",
      "Teclado virtual na tela, digitando ao juntar os dedos ou ao parar sobre a tecla",
      "Começa desarmado: nada é enviado antes de apertar espaço, e o punho fechado pausa",
      "Entrada por /dev/uinput, para funcionar em Wayland",
    ],
    accent: "blue",
  },
] as const satisfies readonly Project[];

/** Reading order of the projects section. */
export const PROJECT_CHAPTERS: readonly { id: string; name: string; anchor: string }[] = PROJECTS.map((project) => ({
  id: project.id,
  name: project.name,
  anchor: `projeto-${project.key}`,
}));

export const STACK = [
  "Rust",
  "Java",
  "Python",
  "TypeScript",
  "Tauri",
  "Leptos",
  "SQLite",
  "QML · GLSL",
  "MediaPipe",
  "React",
  "Next.js",
  "Linux",
] as const;
