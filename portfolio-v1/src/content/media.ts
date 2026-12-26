/**
 * Capturas e vídeos dos projetos (arquivos em /assets/capturas).
 *
 * `approved: false` = ainda não aprovado pelo Gustavo. Em `npm run dev` aparece com o selo "prévia";
 * no build de produção ela simplesmente não aparece. Para liberar, troque para `true`.
 */
import type { ImageMetadata } from "astro";

import lumeDark from "../../assets/capturas/lume/lume-review-dark.webp";
import lumePoster from "../../assets/capturas/lume/lume-chat-poster.webp";
import lumeVideoWebm from "../../assets/capturas/lume/lume-chat.webm?url";
import lumeVideoMp4 from "../../assets/capturas/lume/lume-chat.mp4?url";
import limiarIdle from "../../assets/capturas/limiar/limiar-idle.webp";
import limiarAuth from "../../assets/capturas/limiar/limiar-auth-recorte.webp";
import limiarFailure from "../../assets/capturas/limiar/limiar-failure-recorte.webp";
import limiarSession from "../../assets/capturas/limiar/limiar-session-recorte.webp";
import limiarBlack from "../../assets/capturas/limiar/limiar-black.webp";
import limiarPoster from "../../assets/capturas/limiar/limiar-transicao-poster.webp";
import limiarVideoWebm from "../../assets/capturas/limiar/limiar-transicao.webm?url";
import limiarVideoMp4 from "../../assets/capturas/limiar/limiar-transicao.mp4?url";
import ecoPedindo from "../../assets/capturas/eco/eco-pedindo.webp";
import ecoRepouso from "../../assets/capturas/eco/eco-repouso.webp";
import ecoVideoWebm from "../../assets/capturas/eco/eco-permissao.webm?url";
import ecoVideoMp4 from "../../assets/capturas/eco/eco-permissao.mp4?url";

export interface Still {
  kind: "image";
  src: ImageMetadata;
  alt: string;
  approved: boolean;
}

export interface Clip {
  kind: "video";
  webm: string;
  mp4: string;
  poster: ImageMetadata;
  alt: string;
  approved: boolean;
}

export interface Pending {
  kind: "pending";
  /** o que falta, dito para quem for gravar */
  note: string;
  ratio: string;
}

export type Media = Still | Clip | Pending;

const showUnapproved = import.meta.env.DEV;

/** Se a mídia não foi aprovada e estamos em produção, vira "pending" (e o MediaFrame não mostra nada). */
export function resolve(media: Media, ratio = "16 / 10"): Media {
  if (media.kind === "pending" || media.approved || showUnapproved) return media;
  return { kind: "pending", note: "Captura aguardando aprovação.", ratio };
}

export const media = {
  // Já publicada no site anterior e no README do projeto.
  lumeReview: {
    kind: "image",
    src: lumeDark,
    alt: "Lume na tela Revisar: a pergunta “Me dê uma visão geral do projeto” e a resposta em Markdown, com a lista de crates, uma citação e um bloco de código Rust, sobre painéis de vidro escuros.",
    approved: true,
  },
  lumeChat: {
    kind: "video",
    webm: lumeVideoWebm,
    mp4: lumeVideoMp4,
    poster: lumePoster,
    alt: "Lume na tela Revisar: a pergunta “Me dê uma visão geral do projeto” é digitada e enviada, e a resposta chega aos poucos, em Markdown, com lista, citação e um bloco de código Rust.",
    approved: true,
  },
  limiarIdle: {
    kind: "image",
    src: limiarIdle,
    alt: "Limiar em repouso: fundo desfocado, o relógio em números gigantes mostrando a imagem nítida, a data e a pílula de login.",
    approved: true,
  },
  limiarAuth: {
    kind: "image",
    src: limiarAuth,
    alt: "Recorte da pílula de login do Limiar pedindo a senha de Ana Lima, sob a data.",
    approved: true,
  },
  limiarFailure: {
    kind: "image",
    src: limiarFailure,
    alt: "Recorte da pílula depois de uma senha errada, com a mensagem: Senha incorreta. Confira o Caps Lock e tente de novo.",
    approved: true,
  },
  limiarSession: {
    kind: "image",
    src: limiarSession,
    alt: "Recorte do canto superior direito com o menu de sessões aberto: Hyprland, Hyprland (uwsm) e Plasma (Wayland).",
    approved: true,
  },
  limiarTransition: {
    kind: "video",
    webm: limiarVideoWebm,
    mp4: limiarVideoMp4,
    poster: limiarPoster,
    alt: "Limiar no modo preview: a pílula de login recebe uma senha errada e treme, a senha certa é aceita, o relógio cresce, o véu se dissolve e fica o wallpaper nítido.",
    approved: true,
  },
  /** O wallpaper nítido (último frame), usado na cena do relógio janela. */
  limiarWallpaper: {
    kind: "image",
    src: limiarBlack,
    alt: "",
    approved: true,
  },
  ecoPermission: {
    kind: "video",
    webm: ecoVideoWebm,
    mp4: ecoVideoMp4,
    poster: ecoPedindo,
    alt: "HUD do Eco: um pedido de permissão para rodar “ls -la” aparece no centro, os botões armam e o pedido é permitido.",
    approved: true,
  },
  ecoIdle: {
    kind: "image",
    src: ecoRepouso,
    alt: "HUD do Eco em repouso: conversa ao centro, estado e voz à esquerda, painel de contenção à direita e um buraco negro em shader ao fundo.",
    approved: true,
  },
  acenoVideo: {
    kind: "pending",
    note: "Vídeo do Aceno: só as mãos (modo teclado, fundo preto), até 8 s. Por enquanto o capítulo usa só o desenho dos 21 pontos.",
    ratio: "4 / 3",
  },
} as const satisfies Record<string, Media>;
