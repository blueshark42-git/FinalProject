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
        contentDiv.style.backgroundImage = `${imageUrl}`;
    }
}

window.onload = setRandomBackground;