import { paises } from "../data/info.js"

export function getRegion(id: number): Promise<string> {
    console.log('--------------------------------------')
    console.log('Llama a la function GET Pais')
    console.log('--------------------------------------')

    const promesa = new Promise<string>((resolve, reject) =>{
        //Vamos a simular la latencia de una peticion anadiendo
        //delay con setTimeout
        setTimeout(()=>{
            const region = paises.find( e=> e.id === id)?.region

            if(region){
                resolve(region)
            }else{
                reject(`Region con id ${id} no existe`)
            }
        }, 800)
    })
    return promesa;
}