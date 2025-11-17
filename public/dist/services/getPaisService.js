import { paises } from "../data/info.js";
export function getPais(id) {
    console.log('--------------------------------------');
    console.log('Llama a la function GET Pais');
    console.log('--------------------------------------');
    const promesa = new Promise((resolve, reject) => {
        //Vamos a simular la latencia de una peticion anadiendo
        //delay con setTimeout
        setTimeout(() => {
            const pais = paises.find(e => e.id === id)?.pais;
            if (pais) {
                resolve(pais);
            }
            else {
                reject(`Pais con id ${id} no existe`);
            }
        }, 800);
    });
    return promesa;
}
