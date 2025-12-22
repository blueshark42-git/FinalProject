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

/* BMI Calculator */

function bmiCalc() {


    let weight = parseFloat(document.getElementById("weight").value);
    let heightFt = parseFloat(document.getElementById("feet").value);
    let heightIn = parseFloat(document.getElementById("inches").value);

    let totalHeightIn = (heightFt * 12) + heightIn;

    let bmi = 703 * (weight / (totalHeightIn ** 2));

    if (bmi > 0){
        document.getElementById("result").innerHTML = bmi.toFixed(1);
    }
}