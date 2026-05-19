function mostrarIntegrantes(){

    let integrantes = [
        "Dennis - Líder del equipo",
        "Roger - Encargado del navbar",
        "Bryan - Encargado de Bootstrap",
        "Ana - Encargada de estilos CSS",
        "Sofía - Encargada de JavaScript",
        "Félix - Encargado del footer"
    ];

    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    integrantes.forEach(nombre => {

        lista.innerHTML += `
            <li class="list-group-item">
                ${nombre}
            </li>
        `;

    });

}