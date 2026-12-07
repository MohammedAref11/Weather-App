import rain from "@meteocons/svg-static/fill/rain.svg"; 

function iconAttr(icon, alt) { 
    let img = document.createElement('img'); 
    img.src = icon; 
    img.width = 100; 
    img.height = 100; 
    img.alt = alt; 
    return img
}

document.body.appendChild(iconAttr(rain, "expect rain"))
