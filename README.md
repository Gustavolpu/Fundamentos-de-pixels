# 🖼️ Manipulador de Imagens com Canvas

Projeto desenvolvido para estudo de manipulação de imagens em JavaScript, utilizando o elemento `<canvas>`.  
Permite carregar imagens, aplicar zoom, alterar cores de pixels individuais, converter para escala de cinza (grayscale) e restaurar para o modo RGB original.

---

## 🔧 Tecnologias Utilizadas

- **HTML5** → Estrutura da página e elemento `<canvas>`.
- **CSS3** → Estilização simples e layout centralizado.
- **JavaScript (DOM + Canvas API)** → Manipulação de imagens e pixels.

---

## ▶️ Como Executar

1. Clone o repositório ou baixe os arquivos.
2. Abra o arquivo `index.html` em qualquer navegador moderno (Chrome, Edge, Firefox).
3. Clique em **Choose File** e carregue uma imagem.
4. Use os botões:
   - `Zoom In` → Aproxima a imagem.  
   - `Zoom Out` → Afasta a imagem.  
   - `Grayscale` → Converte a imagem para preto e branco.  
   - `Converter para RGB` → Restaura a imagem colorida original.
5. Clique em qualquer pixel da imagem para alterar sua cor para a selecionada no **color picker**.

---

## 📸 Exemplo de Uso

1. Carregar uma imagem.  
2. Selecionar a cor **#ff0000** (vermelho).  
3. Clicar em qualquer pixel → Ele será alterado para vermelho.  
4. Clicar em **Grayscale** → A imagem fica em preto e branco.  
5. Clicar em **Converter para RGB** → A imagem volta colorida.

---

## 📚 Aprendizados

- Como carregar imagens no **canvas** usando `FileReader` e `drawImage`.  
- Como aplicar filtros manipulando diretamente os pixels (`getImageData` e `putImageData`).  
- Como implementar **zoom com escala** e manter a proporção da imagem.  
- Conceitos básicos de **grayscale** e **modelos de cor RGB**.

---

## 📝 Observações

- O projeto é voltado para fins de **estudo** e pode ser expandido com novas funcionalidades, como:
  - Aplicar outros filtros (blur, contraste, brilho etc.).
  - Baixar a imagem modificada.
  - Adicionar histórico de ações (undo/redo).
  - Manter o filtro grayscale mesmo após aplicar zoom.