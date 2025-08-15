function generateColor() {
    const color = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    
    // Fill the color box with the new color
    const box = document.getElementById("colorBox");
    box.style.backgroundColor = color;
  
    // Update the hex code text
    document.getElementById("colorCode").textContent = color.toUpperCase();
  }
  