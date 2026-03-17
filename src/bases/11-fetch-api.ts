// codigo mas optimizado que en el archivo 10-feach-api.ts en este se trabaja de forma mas optimizada 
// ya que es mas facil de leer de mantener y no se excribe mucho coodigo pera da el mismo resultado
// se simplifica gracias al Async - Await que es muy utilizado

import type { GiphyRandomResponse } from './data/giphy.response';

const API_KEY = '' // Pon tu api key aqui

const createImageInsideDOM = ( url: string ) => {
    const imgElement = document.createElement('img');
    imgElement.src = url;

    document.body.append(imgElement);
}


const getRandomGifUrl  = async (): Promise<string> => {

    const response = await fetch(`https://api.giphy.com/v1/gifs/random?api_key=${ API_KEY }`);

    const { data } = (await response.json()) as GiphyRandomResponse;

    return data.images.original.url;
}

getRandomGifUrl().then( (url) => createImageInsideDOM(url));

