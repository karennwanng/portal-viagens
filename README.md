# Rota Livre Viagens

Portal de viagens fictício, criado como exercício do módulo de Next.js do curso EBAC. A agência, os contatos e os textos são inventados.

## O que o projeto tem

- Página inicial (`/`) com a apresentação da agência e um link para os destinos
- Página `/destinos` com 10 destinos exibidos em cards
- Componente `Layout`, com menu e rodapé usados em todas as páginas
- Componente `CardDestino`, que mostra nome, imagem e descrição de cada destino
- Navegação entre páginas com `next/link`
- Estilos com CSS Modules

## Tecnologias

Next.js (App Router), React, TypeScript e CSS Modules.

## Estrutura de pastas

- `src/app`: as páginas (`/` e `/destinos`)
- `src/components`: `Layout` e `CardDestino`, cada um com seu arquivo de estilos
- `public/fotos`: as imagens dos destinos

## Como rodar

```
npm install
npm run dev
```

Depois, abra http://localhost:3000 no navegador.

## Observações

- Os destinos estão em um array local, sem API.
- Fotos obtidas no Unsplash.