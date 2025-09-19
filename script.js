const flowerCanvas = document.getElementById('flowerCanvas');
const flowerCtx = flowerCanvas ? flowerCanvas.getContext('2d') : null;

if (flowerCanvas) {
    flowerCanvas.width = window.innerWidth;
    flowerCanvas.height = window.innerHeight;

    const flowers = [];
    const flowerCount = 20;
    let yesButtonScale = 1;

    class Flower {
        constructor() {
            this.x = Math.random() * flowerCanvas.width;
            this.y = Math.random() * flowerCanvas.height * 0.5;
            this.size = Math.random() * 20 + 10;
            this.speedY = Math.random() * 1.5 + 0.5;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 0.02 - 0.01;
        }

        draw() {
            flowerCtx.save();
            flowerCtx.translate(this.x, this.y);
            flowerCtx.rotate(this.rotation * Math.PI / 180);
            flowerCtx.fillStyle = 'rgba(255, 182, 193, 0.8)';
            flowerCtx.beginPath();
            for (let i = 0; i < 5; i++) {
                flowerCtx.ellipse(0, 0, this.size / 2, this.size / 4, Math.PI / 5 * i, 0, Math.PI * 2);
            }
            flowerCtx.fill();
            flowerCtx.restore();
        }

        update() {
            this.y += this.speedY;
            this.rotation += this.rotationSpeed;
            if (this.y > flowerCanvas.height + this.size) {
                this.y = -this.size;
                this.x = Math.random() * flowerCanvas.width;
            }
            this.draw();
        }
    }

    function initFlowers() {
        for (let i = 0; i < flowerCount; i++) {
            flowers.push(new Flower());
        }
    }

    function animateFlowers() {
        flowerCtx.clearRect(0, 0, flowerCanvas.width, flowerCanvas.height);
        flowers.forEach(flower => flower.update());
        requestAnimationFrame(animateFlowers);
    }

    initFlowers();
    animateFlowers();

    const yesButton = document.getElementById('yesButton');
    const noButton = document.getElementById('noButton');

    if (noButton) {
        noButton.addEventListener('click', () => {
            const buttonWidth = noButton.offsetWidth;
            const buttonHeight = noButton.offsetHeight;
            const page = document.querySelector('.page');
            const pageRect = page.getBoundingClientRect();
            const maxX = pageRect.right - buttonWidth - 20;
            const maxY = pageRect.bottom - buttonHeight - 20;
            const minX = pageRect.left + 20;
            const minY = pageRect.top + 20;
            const newX = Math.random() * (maxX - minX) + minX;
            const newY = Math.random() * (maxY - minY) + minY;
            noButton.style.position = 'absolute';
            noButton.style.left = `${newX}px`;
            noButton.style.top = `${newY}px`;
            yesButtonScale += 0.2;
            yesButton.style.transform = `scale(${yesButtonScale})`;
        });
    }

    window.addEventListener('resize', () => {
        flowerCanvas.width = window.innerWidth;
        flowerCanvas.height = window.innerHeight;
    });
}