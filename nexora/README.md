# Site da Nexora

Site estático (HTML, CSS e JavaScript puros). Sem build, sem dependências.

## Estrutura
- `index.html` — página única com todas as seções
- `css/style.css` — estilos (cores no topo, em `:root`)
- `js/main.js` — menu mobile, animações, formulário e lista de projetos
- `assets/` — logo recortada da imagem original (sem alterações), favicon
- `netlify.toml` — configuração de publicação

## Rodar localmente
Opção 1: abra `index.html` no navegador (duplo clique).
Opção 2 (recomendada): na pasta do projeto, rode `python3 -m http.server 8000` (ou `npx serve .`) e acesse http://localhost:8000

## Publicar no Netlify
Arraste a pasta inteira em https://app.netlify.com/drop (ou conecte um repositório). Não precisa de comando de build.
O formulário já usa Netlify Forms: após publicar, as solicitações aparecem em Forms, no painel do site.
Localmente, o envio é apenas simulado.

## Trocar projetos demonstrativos
Edite a lista `PROJETOS` no início de `js/main.js` (título, descrição, `imagem` e `link`).
