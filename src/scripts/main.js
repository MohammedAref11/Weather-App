import rain from "@meteocons/svg-static/fill/rain.svg"; 

function icon(icon, alt, w, h) { 
    let img = document.createElement('img'); 
    img.src = icon; 
    img.width = w; 
    img.height = h; 
    img.alt = alt;
    return img
}


