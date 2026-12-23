# Portfólio — Antônio Ramos

Portfólio pessoal (PT/EN) de Antônio Ramos — Data Scientist, pesquisador em IA e professor.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · Framer Motion · lucide-react

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
```

## Atualizando o conteúdo

Todo o texto (experiências, formação, publicações, projetos, skills) está em
[`src/content.ts`](src/content.ts), com cada campo em `pt` e `en`.
A foto fica em `public/antonio.jpg`.

## Deploy (Vercel)

Framework preset **Vite**, build `npm run build`, output `dist`, root directory = raiz do repositório.

O site antigo (HTML/CSS/jQuery) continua disponível no histórico do git (commit `de681e0`).
