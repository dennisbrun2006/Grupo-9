function mostrarIntegrantes(){

    let integrantes = [
        "Dennis",
        "Roger",
        "Bryan",
        "Ana",
        "Sofía",
        "Félix"
    ];

    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    integrantes.forEach(nombre => {

        lista.innerHTML += `
            <li>${nombre}</li>
        `;

    });

}