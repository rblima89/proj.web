# Conversão para React (Vite) a partir do arquivo enviado

## Como usar estes arquivos (src-only)

1. Na pasta `primeirobi/`, crie o projeto:
   ```bash
   npm create vite to-do -- --template react
   cd to-do
   npm install
   ```

2. **Substitua** a pasta `src/` gerada pelo Vite pelos arquivos `src/` deste pacote.
   (Opcional) Substitua também o `index.html` na raiz do Vite pelo `index.html` deste pacote.

3. Rode:
   ```bash
   npm run dev
   ```

### O que foi feito
- Estado de lista: `useState([{ id, text }])`
- Input controlado: `value` + `onChange`
- Renderização via `.map()` com `key={id}`
- Adicionar: cria `{ id: Date.now(), text }` e atualiza imutavelmente
- Remover: usa `.filter()` para gerar novo array

### Observações do upload
Detectado index.html em: atv6/index.html
CSS encontrados: ['atv6/style.css', '__MACOSX/atv6/._style.css']
JS encontrados: ['atv6/script.js', '__MACOSX/atv6/._script.js']