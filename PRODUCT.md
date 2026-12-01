# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + HTML/CSS/JS puro, build estático em `dist/` via `npm run build` (definido no pedido do Maestro). Formulário de contato grava na tabela pública `contatos` do Supabase via supabase-js (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` em `.env`; RLS só permite INSERT para anon, então o insert não usa `.select()`).

## Users

Recrutadores e empresas de tecnologia/IA (confirmado pelo Maestro). O Vítor busca vagas em Uberlândia, presenciais ou híbridas. O visitante precisa entender rápido o que ele faz, ver provas concretas e chegar ao LinkedIn ou ao formulário.

## Brand direction (pinned by the requester)

Tema escuro inspirado em terminais e orquestração de agentes, com o amarelo da foto como acento. Escolha confirmada pelo Maestro em 30/11/2026, sem mais perguntas.

## Product Purpose

Portfólio pessoal de Vítor Hugo Souza de Araújo, AI Trainer | Prompt Engineer de Uberlândia/MG. Apresenta o trabalho dele com agentes de IA (treinamento, prompts, fluxos, bases de conhecimento) e o projeto autoral Hz Agent Deck. O site cumpre o papel quando um visitante sai sabendo o que ele faz e entra em contato ou abre o LinkedIn.

## Positioning

Ele não só escreve prompts: constrói as ferramentas com que orquestra agentes. O Hz Agent Deck é um app Electron próprio, com servidor MCP próprio, que coloca até 8 agentes Claude Code para trabalhar juntos sob um "Maestro". Junta prática real de atendimento com IA na Blips com raízes em suporte técnico de equipamentos industriais.

## Operating Context

Visitantes chegam pelo LinkedIn (linkedin.com/in/hvitorz) e pelo GitHub (github.com/hvitorz). Leem no desktop e no celular. O site é estático e o Maestro faz o deploy depois.

## Capabilities and Constraints

- Fonte única de fatos: `_ref/perfil.md`. Nada de inventar cargos, números, clientes ou métricas.
- Não publicar e-mail nem telefone do Vítor. O contato é feito pelo formulário (Supabase) e pelo LinkedIn.
- Projeto da Blips: falar das atividades sem expor dados internos.
- O repositório do Hz Agent Deck é privado (o CLAUDE.md do projeto diz isso), então quem não tiver acesso abre um link que dá 404.
- Idioma: português do Brasil.

## Brand Commitments

Nome: Vítor Hugo (completo: Vítor Hugo Souza de Araújo). Título: "AI Trainer | Prompt Engineer". Foto oficial: `assets/vitor-foto.png` (fundo amarelo, camiseta da Blips).

## Evidence on Hand

- Prints oficiais e limpos do Hz Agent Deck: `_ref/hzdeck-src/HzAgenteDeck-main/docs/images/` (grid-8, focus-broadcast, new-terminal, settings, empty).
- Ficha técnica do Deck: `assets/hz-deck/README-projeto.md`.
- Agente n8n: só o relato do post no LinkedIn. Não há prints, então nada de inventar telas.
- Experiência, formação, 7 certificações e competências: `_ref/perfil.md`.
- Não existem depoimentos, métricas nem clientes, e nada disso deve ser fabricado.

## Product Principles

1. Provar em vez de afirmar: mostrar o Deck funcionando e as atividades reais.
2. Verdade acima de impacto: cada fato tem que estar no perfil.
3. Caminho curto até o contato: LinkedIn e formulário sempre por perto.
4. Mostrar o ofício: a forma do site também demonstra o cuidado de quem estrutura agentes.

## Accessibility & Inclusion

WCAG AA de contraste, alt em todas as imagens, navegação por teclado, respeito a `prefers-reduced-motion`.
