const input = document.getElementById("entrada");
const elemento = document.getElementById("status");
const boton = document.getElementById("btnAgregar");


boton.onclick = function (){
    

    if(elemento.value.trim()==="") return;
    
    const container = document.getElementById("contenedorCards");
    const card = document.createElement('div');
    card.style.width = "200px";
    card.style.height = "100px";
    card.style.padding = "10px";
    card.textContent = input.value;
    card.style.fontSize = "2.5rem"
    card.style.borderRadius = "10px"

    if(elemento.value==="pendiente"){
        card.style.backgroundColor = "#0063FF";
    
    }else if(elemento.value==="enProceso"){
        card.style.backgroundColor = "#FAFF24";
    
    }else{
        card.style.backgroundColor = "#1AFF1A";
    }
    container.appendChild(card);
    input.value = "";
    
    
}

