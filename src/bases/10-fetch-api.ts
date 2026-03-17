import type { GiphyRandomResponse } from './data/giphy.response';

const API_KEY = '' // Pon tu api key aqui

const myRequest = fetch(`https://api.giphy.com/v1/gifs/random?api_key=${ API_KEY }`);

const createImageInsideDOM = ( url: string ) => {
    const imgElement = document.createElement('img');
    imgElement.src = url;

    document.body.append(imgElement);
}


// Forma mas optimizada
myRequest
.then( (response) => response.json())
.then(( { data }: GiphyRandomResponse) => {
    const imageUrl = data.images.original.url;
    createImageInsideDOM(imageUrl)
})
.catch((err) => {
    console.error(err);
})




// // Forma mas optimizada
// myRequest
// .then( (response) => response.json())
// .then(( { data }: GiphyRandomResponse) => {
    
//     const imageUrl = data.images.original.url;

//     const imgElement = document.createElement('img');
//     imgElement.src = imageUrl;

//     document.body.append(imgElement);
// })
// .catch((err) => {
//     console.error(err);
// })



// otra forma de implementarlo definionedo data como: GiphyRandomResponse
// myRequest.then( (response) => response.json())
// .then((data: GiphyRandomResponse) => {
//     const imageUrl = data.data.images.original.url;
//     console.log(imageUrl);
//     const imgElement = document.createElement('img');
//     imgElement.src = imageUrl;
//     document.body.append(imgElement);
// })
// .catch((err) => {
//     console.error(err);
// })



// forma larga no es correcta ya que no esta anidada
// myRequest.then( (response) => {
    
//     response.json().then( (data) =>{
//         console.log(data);
//     });
// })
// .catch( (err) => {
//     console.error(err);
// })


