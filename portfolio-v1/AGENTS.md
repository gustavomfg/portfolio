# gustavo.mfg — notas para agentes

- Site estático em Astro 7 + TypeScript estrito. `npm run dev` (o dev server roda em segundo plano: `npx astro dev stop` encerra), `npm run build` (sync, tsc e build).
- Todo texto fica em `src/content/site.ts`; mídia em `src/content/media.ts`, com os arquivos em `assets/capturas/`. Mídia com `approved: false` só aparece no dev.
- Sem JS o conteúdo precisa continuar completo: entradas e cenas só escondem coisas com `html.js`.
- Animar só `transform` e `opacity`. Respeitar `prefers-reduced-motion`. Nada de scroll-jacking.
- O projeto Aceno vem de um repositório privado: nunca publicar link, nome do repositório nem código dele.
