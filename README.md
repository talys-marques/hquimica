# H Química

Site institucional estático da [H Química](https://hquimica.com), uma empresa do Grupo Herval, feito em [Astro](https://astro.build). Substitui o WordPress: não há banco de dados nem painel, cada alteração no repositório gera o site de novo.

Páginas: início, sobre, produtos (listagem e uma página por produto), representantes por estado, blog com as notícias, contato e 404. Os endereços são os mesmos do WordPress (`/sobre/`, `/dublagens/`, `/institucional/slug-da-noticia/`...), então links antigos continuam funcionando. `/category/institucional/` redireciona para `/blog/`.

## Rodar no computador

Requer Node.js 22.23 ou mais novo.

```bash
npm install
npm run dev        # site em http://localhost:4321, atualiza ao salvar
npm run build      # gera o site final em dist/
npm run preview    # serve o dist/ para conferir antes de publicar
npm run verificar  # depois do build: procura links internos quebrados
```

## Onde fica cada coisa

| Arquivo | O que tem |
|---|---|
| `src/config.mjs` | Contatos do topo, unidades (endereço, telefone, e-mail e `mapa`, o texto buscado no Google Maps da página de contato), menu, segmentos, produtos (textos e aplicações) e o envio do formulário |
| `src/data/representantes.json` | Representantes por estado: nome, empresa, CNPJ, telefones, e-mails e área de atuação |
| `src/content/blog/*.md` | Notícias, uma por arquivo. O nome do arquivo vira o endereço `/institucional/nome-do-arquivo/` |
| `src/assets/img/` | Fotos e selos. São convertidas para WebP/AVIF em vários tamanhos no build |
| `src/pages/` | Uma página por arquivo. Os textos de início e sobre estão direto em `index.astro` e `sobre.astro` |
| `public/` | Favicons e `og.jpg` (imagem de compartilhamento em redes sociais) |

### Nova notícia

Crie `src/content/blog/titulo-da-noticia.md`:

```md
---
titulo: "Título da notícia"
data: 2026-10-28
categoria: Institucional
resumo: "Uma ou duas frases que aparecem no card da listagem."
---
Texto em Markdown. Parágrafos separados por linha em branco, _itálico_, **negrito** e [links](https://exemplo.com).
```

### Representantes

O mapa do Brasil vem do pacote `@svg-maps/brazil` (desenho do [MapSVG](https://mapsvg.com/maps/brazil), licença CC BY 4.0, que exige o crédito exibido abaixo do mapa). No mapa, os estados ficam destacados em vermelho claro quando têm algum contato além de "Comercial H Quimica". Um contato com `"demaisRegioes": true` aparece como "Demais regiões do estado". O link `/representantes/#rs` já abre o estado escolhido.

### Formulário de contato

O visitante escolhe a unidade (Dois Irmãos ou Bezerros) e a mensagem vai para o e-mail dela. Enquanto `CONTATO.envio` for `null` em `src/config.mjs`, o botão abre o aplicativo de e-mail do visitante com a mensagem pronta. Para receber direto, sem depender do e-mail do visitante, coloque em `envio` a URL de um serviço que aceite POST de formulário (Formspree, Getform, um fluxo HTTP do Power Automate...). Os campos enviados são `unidade`, `nome`, `email`, `telefone`, `empresa`, `cidade`, `estado` e `mensagem`.

## Publicação

`.github/workflows/deploy-pages.yml` publica no GitHub Pages a cada push na `main`. Em **Settings > Pages**, escolha **GitHub Actions** como fonte. Sem domínio próprio o site fica em `usuario.github.io/hquimica/`; com o domínio `hquimica.com` configurado ali, ele passa a rodar na raiz, sem mudar nada no código.

Para gerar localmente como no GitHub Pages:

```bash
SITE_URL=https://usuario.github.io BASE_PATH=/hquimica npm run build
BASE_PATH=/hquimica npm run verificar
```

No Git Bash do Windows, coloque `MSYS_NO_PATHCONV=1` antes dos comandos; sem isso ele troca `/hquimica` por `C:/Program Files/Git/hquimica`.

## O que ficou de fora do WordPress

- **Pesquisa de satisfação 2025-2026** (`/pesquisa-de-satisfacao-de-clientes-h-quimica-2025-2026/`): questionário que grava respostas em servidor, não entra num site estático. Precisa de um serviço externo (Forms, Emarsys...) e um link para ele.
- **Linha do tempo "Nossa história"** da página Sobre: estava oculta em todas as telas no WordPress.
- **Páginas de portfólio** (`/portfolio/calcadista/` e outras): estavam no sitemap, mas sem link no site. Os segmentos aparecem só como lista na home.
- **Busca e comentários**: com poucas páginas e notícias de 2024, foram removidos.
