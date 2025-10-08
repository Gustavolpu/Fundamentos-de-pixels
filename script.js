document.addEventListener('DOMContentLoaded', () => {
    const imageLoader = document.getElementById('imageLoader');
    const canvas = document.getElementById('imageCanvas');
    const ctx = canvas.getContext('2d');
    const zoomInbutton = document.getElementById('zoomIn');
    const zoomOutbutton = document.getElementById('zoomOut');
    const colorPicker = document.getElementById('colorPicker');
    const grayscaleButton = document.getElementById('grayscaleButton');
    const convertToRGB = document.getElementById('convertToRGB');
    let img = new Image ();
    let scale = 1;
    let originalImageData = null; // variável para armazenar a imagem original

    imageLoader.addEventListener('change', (e) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            img.onload = () => {
                drawImage();
                   originalImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(e.target.files[0])
    });
    zoomInbutton.addEventListener('click', () => {
        scale *= 1.2;
        drawImage();
         originalImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    });
    zoomOutbutton.addEventListener('click', () => {
        scale /= 1.2;
        drawImage();
         originalImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    });

    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const pixel = ctx.getImageData(x, y, 1, 1);
        const data = pixel.data;
        const color = hextorgb(colorPicker.value);
        data[0] = color.r;
        data[1] = color.g;
        data[2] = color.b;
        ctx.putImageData(pixel, x, y);
    });

        function drawImage() {
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        }
        
    function hexToRgb(hex) {
        const bigint = parseInt(hex.slice(1), 16);
        const r = (bigint >> 16) & 255;
        const g = (bigint >> 8) & 255;
        const b = bigint & 255;
        return {r,g,b};
        
    }
  
    grayscaleButton.addEventListener('click', () => {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const gray = 0.3 * r + 0.59 * g + 0.11 * b; // fórmula de luminosidade
            data[i] = data[i + 1] = data[i + 2] = gray;
        }

        ctx.putImageData(imageData, 0, 0);

    });

    function drawImage() {
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    }
   convertToRGB.addEventListener('click', () => {
        if (originalImageData) {
            ctx.putImageData(originalImageData, 0, 0);
        }
    });
});
    