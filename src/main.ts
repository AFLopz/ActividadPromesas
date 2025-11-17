import { getPais } from "./services/getPaisService";

const btn = document.getElementById("userNumber") as HTMLButtonElement;
const salida = document.getElementById("usuarios") as HTMLElement;

function getIdFromButton(): number | undefined {
    console.log('--------------------------------------')
    console.log('Llama a la function GET ID FROM BUTTON')
    console.log('--------------------------------------')

    const input = prompt("Introduce un numero de usuario (1-3)")
    const id = Number(input)
    if(Number.isNaN(id)){
        alert("No as introducido un numero")
        return
    }
    return id
}

function findPais(id: number): void{
    console.log('--------------------------------------')
    console.log('Llama a la function FIND EMPLEADO')
    console.log('--------------------------------------')
    getPais(id)
        .then((pais) =>{
            console.log("PROMISE RESOLVE, PASO PRO EL THEN")
            console.log(pais, 'pais')
            salida.textContent = `El Pais buscado es ${pais}`
        })
        .catch((error)=>{
            console.log("PROMISE RESOLVE, PASO POR EL CATCH")
            console.log(error, 'error')
            salida.textContent = error
        })
}

btn.addEventListener("click", ()=> {
    console.log('--------------------------------------')
    console.log('Llama a la function ADD EVENT LISTENER')
    console.log('--------------------------------------')

    try{
        const id= getIdFromButton()
        if(id!= undefined)findPais(id)
    }catch (error){
        const message = error instanceof Error ? error.message : "error inesperado"
        salida.textContent = message
    }
})