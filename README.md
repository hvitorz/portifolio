# Portfólio · Vítor Hugo

Site estático de Vítor Hugo Souza de Araújo, AI Trainer | Prompt Engineer em Uberlândia/MG. Feito com Vite e HTML/CSS/JS puro, num visual de painel de partidas split-flap.

## Rodar

```bash
npm install
cp .env.example .env   # preencha VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY
npm run dev            # desenvolvimento
npm run build          # gera dist/
npm run preview        # serve dist/ em http://localhost:4173
```

## Contato (Supabase)

O formulário faz `insert` na tabela pública `contatos` (nome, email, mensagem) usando supabase-js, sem `.select()`, porque o RLS só permite INSERT para anon. Se as variáveis não existirem no build, o formulário dá lugar a um link para o LinkedIn.

## Estrutura

- `index.html`: conteúdo e meta tags (Open Graph em `/og.png`)
- `src/styles.css`: tokens e estilos
- `src/flap.js`: animação split-flap (desligada com `prefers-reduced-motion`)
- `src/contact.js`: formulário
- `public/`: fontes self-hosted, imagens, favicon e og.png
- `.impeccable/og/og.html`: fonte da imagem Open Graph (renderizada com o Chrome headless)

## Depois do deploy

Defina `VITE_SITE_URL=https://seu-dominio` (no `.env` ou nas variáveis do provedor) e rode o build de novo. Assim `og:image`, `twitter:image`, `og:url` e `canonical` saem absolutos, e o card do LinkedIn funciona.
