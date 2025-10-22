const persona ={
    nombre : "Usi",
    edad : 19,
    pais : "Mexico"
};

const personaJSON = JSON.stringify(persona);
console.log(personaJSON);

const personaOBJETO = JSON.parse(personaJSON);
console.log(personaOBJETO);

const resultado = document.querySelector(".resultado");
resultado.textContent = "Nombre: " + personaOBJETO.nombre + " edad:"+personaOBJETO.edad + " pais: "+personaOBJETO.pais;