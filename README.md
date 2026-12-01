# Atlas Visual da Aprovação para Recenseador do IBGE

## Abrir a página local

O `index.html` abre por duplo clique: ele contém a página completa e usa os arquivos de fonte locais. Para trabalhar no código React, na pasta `pagina-de-vendas`, rode:

```powershell
npm install
npm run dev
```

Abra o endereço local que o Vite mostrar no terminal e acrescente `/app.html` para ver a versão React durante a edição.

## Antes de publicar

- Envie as páginas e capas originais para `public/assets/originais/`.
- Use `05-inventario-de-mockups.md` e `06-manifesto-visual.md` para preencher os espaços reservados.
- Confirme os quatro bônus, o preço, os termos da garantia, o suporte e os dados legais.
- Atualize `src/comercial.js` com o checkout só depois de confirmar o destino.
- Execute `npm run build` para gerar `dist/index.html` (versão estática) e `dist/app.html` (versão React).
