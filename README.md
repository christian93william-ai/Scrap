# Painel de Scrap — BR02

Site estático (HTML + CSS + JS), sem build.

    index.html
    css/styles.css
    js/app.js
    js/vendor/  (Chart.js, chartjs-plugin-datalabels, SheetJS)

## Publicar no Cloudflare Pages
1. dash.cloudflare.com → Workers & Pages → Create → Pages → Upload assets
2. Arraste a pasta `painel-scrap` inteira (com o index.html na raiz)
3. Deploy → depois em Custom domains, aponte o seu domínio

Ou via CLI:

    npx wrangler pages deploy painel-scrap --project-name=painel-scrap

Os dados continuam vindo do Google Sheets (a planilha precisa estar compartilhada para leitura por link).
