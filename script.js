/* Sets a random one of 3 background images */

const images = ['hero1.jpg', 'hero2.jpg', 'hero3.jpg'];
const folderPath = 'images/';

function setRandomBackground() {
    const randomIndex = Math.floor(Math.random() * images.length);
    const selectedImage = images[randomIndex];
    
    // The overlay and image URL
    const imageUrl = `url('${folderPath}${selectedImage}')`;
    
    // Target the specific div
    const contentDiv = document.getElementById('content');
    
    if (contentDiv) {
        const overlay = 'linear-gradient(rgba(80, 80, 80, 0.6), rgba(80, 80, 80, 0.6))';
        contentDiv.style.backgroundImage = `${overlay}, ${imageUrl}`;
    }
}

window.onload = setRandomBackground;