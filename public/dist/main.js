import { getPais } from "./services/getPaisService.js";
const btn = document.getElementById("userNumber");
const salida = document.getElementById("usuarios");
function getIdFromButton() {
    console.log('--------------------------------------');
    console.log('Llama a la function GET ID FROM BUTTON');
    console.log('--------------------------------------');
    const input = prompt("Introduce un numero de usuario (1-3)");
    const id = Number(input);
    if (Number.isNaN(id)) {
        alert("No as introducido un numero");
        return;
    }
    return id;
}
async function findPais(id) {
    console.log('--------------------------------------');
    console.log('Llama a la function GET ID FROM BUTTON');
    console.log('--------------------------------------');
    if (id === undefined)
        return;
    try {
        const pais = await getPais(id);
        console.log(pais, 'empleado');
        salida.textContent = `El Pais buscado es: ${pais}`;
    }
    catch (error) {
        console.log(error, 'Error');
        salida.textContent = error instanceof Error ? error.message : String(error);
    }
}
btn.addEventListener("click", () => {
    console.log('--------------------------------------');
    console.log('Llama a la function ADD EVENT LISTENER');
    console.log('--------------------------------------');
    try {
        const id = getIdFromButton();
        findPais(id);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "error inesperado";
        salida.textContent = message;
    }
});
