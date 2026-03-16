function cambiarTexto() {
    const titulo = document.getElementById("mensaje-cabecera");
    titulo.innerHTML = "Holaaaaaaaaaa";
    titulo.style.color = "#2c5282";
}

function lanzarAlerta() {
    alert("Aguas");
}

function interactuarFoco() {
    let imagen = document.getElementById("foco-img");
    
    
    if (imagen.src.includes("focoApagado.png")) {
        imagen.src = "focoPrendido.png";
    } else {
        imagen.src = "focoApagado.png";
    }
}