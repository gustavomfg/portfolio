/*
 * Commits reais, copiados do `git log` dos repositórios públicos (branch main do GitHub):
 * NOCT (Lume), UMBRA (Limiar) e prototype-u01 (Eco). Viram a textura atrás do topo da página.
 * Cada linha leva a cor do projeto. O Aceno fica de fora: o repositório é privado.
 */
export type Commit = { hash: string; accent: "peach" | "pink" | "teal"; subject: string };

export const commits: readonly Commit[] = [
  { hash: "0db720d", accent: "peach", subject: "docs(contributing): split commits per logical change in the same PR" },
  { hash: "520ecb1", accent: "peach", subject: "feat(context): send every file that fits the model by default [security-review]" },
  { hash: "71fb363", accent: "peach", subject: "feat(vault): keep the master key in a local file without a system keyring [security-review]" },
  { hash: "0a8f47f", accent: "pink", subject: "feat(handoff): primeiro frame do Hyprland com o wallpaper nítido" },
  { hash: "5bf6878", accent: "pink", subject: "feat(greeter): cursor do campo de senha pisca com fade" },
  { hash: "ed4800e", accent: "pink", subject: "feat(greeter): design \"relógio janela\" no greeter Quickshell" },
  { hash: "54c0914", accent: "teal", subject: "limpeza: sobras da janela antiga (propriedade sem uso e comentários)" },
  { hash: "c00472f", accent: "teal", subject: "interface: fundo a 6 fps em repouso e onda parada em silêncio (CPU ~2 %)" },
  { hash: "3c909c5", accent: "teal", subject: "interface: o HUD vira a janela padrão, no tema vermelho (ULTRON_HUD=0 volta à anterior)" },
  { hash: "b681f7f", accent: "teal", subject: "feat: estado das jaulas (Gate.check) e ação barrada distinta de negada" },
  { hash: "07bddb4", accent: "teal", subject: "feat: a conversa pela janela, numa fila única com o terminal como reserva" },
  { hash: "593d702", accent: "teal", subject: "feat(mente): teto de 16 KB por linha sem derrubar a conexão e chat pelo socket" },
  { hash: "9321862", accent: "teal", subject: "feat: voz local do Ultron (Piper + tratamento no ffmpeg), em amostras" },
  { hash: "d8ed0a4", accent: "peach", subject: "fix(agents): stop false \"version does not exist\" findings and handle incomplete answers" },
  { hash: "c77b227", accent: "peach", subject: "feat(agents): let up to three agents answer one question in parallel [security-review]" },
  { hash: "3b93f70", accent: "teal", subject: "feat: TCP da sandbox só em 80, 443 e 53" },
  { hash: "09a0b22", accent: "teal", subject: "feat: sandbox fechada (/dev mínimo, sessão isolada, Wayland restrito, Landlock)" },
  { hash: "8e56f16", accent: "teal", subject: "fix: ler_arquivo não relê trecho já lido na mesma resposta" },
  { hash: "a7559d4", accent: "teal", subject: "feat: memória persistente em SQLite" },
  { hash: "650b317", accent: "teal", subject: "feat: ferramentas com permissão e sandbox" },
  { hash: "644ab56", accent: "peach", subject: "fix(chat): say what became of the findings of every answer" },
  { hash: "6d4d433", accent: "peach", subject: "feat(packaging): a portable Linux tar.gz with the binary, the icon and a LEIA-ME" },
  { hash: "772a47a", accent: "pink", subject: "feat(power): collapse the rings before restart or shut down" },
  { hash: "7080918", accent: "pink", subject: "feat(i18n): pt-BR interface and a time-of-day greeting" },
  { hash: "95c29eb", accent: "pink", subject: "feat(auth): hold the eye icon to peek at the password" },
  { hash: "ba8b894", accent: "pink", subject: "fix(idle): measure the display refresh instead of assuming 60 Hz" },
  { hash: "321b40c", accent: "pink", subject: "feat(auth): show Caps Lock and the keyboard layout beside the hint" },
  { hash: "8cb4710", accent: "pink", subject: "perf(idle): tick the idle clock on whole display frames with a fixed step" },
  { hash: "b48ce69", accent: "pink", subject: "fix(boot): hand the Plymouth splash straight to the greeter" },
  { hash: "874e658", accent: "pink", subject: "fix(vt): keep the text console blank around the greeter" },
  { hash: "394ded8", accent: "pink", subject: "fix(auth): keep a pending PAM prompt open across Esc instead of restarting" },
  { hash: "412621b", accent: "peach", subject: "fix(deps): cookie 0.18.3 and url 2.5.9 for RUSTSEC-2026-0594 and RUSTSEC-2026-0592" },
  { hash: "2a56c4f", accent: "peach", subject: "fix(test): read the installer workflow with LF line ends, as a Windows checkout gives CRLF" },
  { hash: "49cbfe1", accent: "peach", subject: "feat(shell): [security-review] the webview does not act as a browser in a release build" },
  { hash: "4e2a475", accent: "peach", subject: "feat(ui): warn on the approval card when a file runs code on build or install" },
  { hash: "fa7f251", accent: "peach", subject: "feat(files): [security-review] refuse Git, CI and self-running files, device names and encoded paths" },
  { hash: "7f3f634", accent: "peach", subject: "feat(files): [files] approve, reject and undo proposed changes to project files" },
  { hash: "a1c06dc", accent: "pink", subject: "feat(launch): gate session launch on presented black frame" },
];
