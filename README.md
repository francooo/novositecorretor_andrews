# Andrews Franco Imóveis

Site estático em React e Vite. Requer Node 22.18 ou mais recente e pnpm.

## Uso diário

| Comando | O que faz |
|---|---|
| `pnpm install` | Instala as dependências |
| `pnpm dev` | Abre o site para edição |
| `pnpm images` | Converte as fotos da pasta `fotos/` |
| `pnpm build:preview` | Gera a prévia, sem indexação no Google |
| `pnpm build` | Gera a versão de produção em `dist/` |
| `pnpm preview` | Mostra o conteúdo de `dist/` |
| `pnpm check` e `pnpm test` | Conferem tipos e regras |

## Preencher os dados

Edite `client/src/data/site.ts`: WhatsApp, CRECI, cidade, domínio, e-mail, Instagram e texto da página Sobre. Campos vazios não aparecem no site.

## Cadastrar um imóvel

1. Coloque as fotos em `fotos/nome-do-imovel/`, com nomes sem espaços nem acentos (`01.jpg`, `02.jpg`).
2. Rode `pnpm images`.
3. Copie um item em `client/src/data/properties.ts`, troque os dados e use `demo: false`. As fotos são citadas sem extensão: `nome-do-imovel/01`.
4. Rode `pnpm build:preview` e confira com `pnpm preview`.

## Trava de publicação

`pnpm build` para e lista o que falta enquanto não houver WhatsApp, CRECI, cidade, domínio e direito de uso das fotos institucionais, ou se existir imóvel fictício no catálogo.

## Vercel

Por enquanto, o `vercel.json` publica com `pnpm build:preview`: aceita dados incompletos, marca os imóveis fictícios como demonstração e deixa o site fora do Google. Quando os dados reais estiverem preenchidos, troque o comando para `pnpm build`.
