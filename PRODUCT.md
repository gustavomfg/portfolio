# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two readers, usually one after the other:

- **Recrutador ou RH:** faz a triagem em segundos. Precisa entender quem é o Gustavo, o que ele procura e como falar com ele, sem jargão.
- **Dev ou líder técnico:** chega depois e abre o código. Precisa ver projetos reais, decisões técnicas e o estado honesto de cada um.

## Product Purpose

Portfólio pessoal de Gustavo Maquias, 22 anos, estudante de Análise e Desenvolvimento de Sistemas na UniFil (2025–2028). Ele procura o primeiro emprego em TI: estágio, vaga júnior ou suporte técnico, em qualquer área de TI, e aceita presencial, híbrido ou remoto. Ainda não tem experiência formal; o site mostra projetos que ele fez por conta própria e usa no dia a dia.

Sucesso é o visitante agir: mandar e-mail, chamar no LinkedIn, baixar o currículo em PDF ou abrir o GitHub. Todas as quatro contam.

## Positioning

Sem experiência formal, a prova são projetos que ele usa de verdade no próprio computador (a tela de login do Linux, o app de revisão de código, o agente), mostrados com código, terminal e capturas reais, e com o estado honesto de cada um (protótipo, pré-lançamento, versão 1.0).

## Operating Context

O recrutador abre o link vindo do currículo, do LinkedIn ou de uma candidatura, muitas vezes no celular. O dev abre no desktop e segue para os repositórios no GitHub.

## Capabilities and Constraints

- Site estático em Astro 7 com TypeScript estrito, pronto para a Vercel. GSAP com ScrollTrigger sobre o scroll nativo.
- Todo texto em pt-BR, em `src/content/site.ts`; mídia em `src/content/media.ts` e `assets/capturas/`.
- Sem JS o conteúdo continua completo. Animar só `transform` e `opacity`, respeitar `prefers-reduced-motion`, sem scroll-jacking.
- Quando o site e o código dos projetos discordam, vale o código.
- Projetos e nomes de exibição: Lume (repo NOCT), Limiar (repo UMBRA), Eco (repo prototype-u01, em destaque) e Aceno (repositório privado).
- **Aceno é privado:** nunca publicar código, nome do repositório nem links dele.
- Nada de chaves, `.env`, caminhos pessoais ou dados privados no site ou nas gravações. Vídeos curtos (até 8 s, sem áudio), com poster, e só entram no site depois da aprovação dele.
- Merge e deploy em produção só com aprovação explícita dele.

## Brand Commitments

- Nome no site: "Gustavo Maquias"; marca do site: gustavo.mfg.
- Voz: primeira pessoa, direta, a voz dele. Sem tom de venda e sem exagerar experiência.
- Direção visual: a madrugada das 04:20 (azul-petróleo, lua amarela, serras do Limiar), com um chão de cor e um desenho próprios em cada projeto. Nada de fundo quase preto e liso.
- Não pode parecer feito por IA: cada projeto com layout próprio e conteúdo real.

## Evidence on Hand

- Capturas e vídeos em `assets/capturas/` (Lume, Limiar e Eco). O fundo do Limiar é um shader próprio (`tools/limiar-wallpaper.html`).
- Trechos reais de código em `src/content/code.ts`.
- Release Lume `rust-v0.1.0`: pré-lançamento de 26/11/2026, com instaladores para Linux, Windows e macOS.
- Currículo em `public/curriculo-gustavo-maquias.pdf`.
- Certificação: Fundamentos do GitHub, DataCamp, 2026.
- Não há vídeo do Aceno (adiado: mostraria o rosto e o ambiente dele). Não há depoimentos, empregos anteriores nem métricas de uso: não inventar.

## Product Principles

1. Honestidade antes de impressionar: o estado real de cada projeto, sem inflar.
2. Prova real em vez de adjetivos: código, terminal e capturas dos próprios projetos.
3. Contato a um passo para quem faz triagem; profundidade técnica para quem quer abrir o código.
4. A privacidade dele e do Aceno vale mais que qualquer conteúdo.

## Accessibility & Inclusion

Movimento reduzido respeitado, conteúdo completo sem JS e leitura boa no celular (verificado a 390 px, 320 px e com fonte em 200%).
