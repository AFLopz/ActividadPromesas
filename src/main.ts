import { getPais } from "./services/getPaisService";
import { getRegion } from "./services/getRegionService";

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

function findPaisYRegion(id: number): void{
    console.log('--------------------------------------')
    console.log('Llama a la function FIND EMPLEADO')
    console.log('--------------------------------------')
    Promise.all([getPais(id),getRegion(id)])
    .then(([pais, region]) => {
        console.log("PROMISE RESOLVE, PASO PRO EL THEN")
        console.log("Resultado Promise.all:", { pais, region });
        salida.textContent = `País: ${pais} | Región: ${region}`;
    })
    .catch((error: unknown)=>{
        console.log("PROMISE RESOLVE, PASO POR EL CATCH")
        console.log(error, 'error')
        const message = error instanceof Error ? error.message : String(error);
        salida.textContent = message
    });
}

btn.addEventListener("click", ()=> {
    console.log('--------------------------------------')
    console.log('Llama a la function ADD EVENT LISTENER')
    console.log('--------------------------------------')

    try{
        const id= getIdFromButton()
        if(id!= undefined) findPaisYRegion(id)
    }catch (error){
        const message = error instanceof Error ? error.message : "error inesperado"
        salida.textContent = message
    }
})