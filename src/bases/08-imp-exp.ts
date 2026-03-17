import { heroes, Owner, type Hero } from './data/heroes.data'



const getHeroById = (id: number): Hero | undefined => {
    
    const hero = heroes.find( (hero) => {
        return hero.id === id;
    });

    // if  (!hero) {
    //     throw new Error(`No existe un heroe con el id ${ id }`)
    // }

    return hero;
}

//console.log(getHeroById(4));

// ejercicio mio

// export const getHeroByOwner = (owner: string): Hero[] | undefined => {
//     const ownerhero = heroes.filter( (ownerhero) => {
//         return ownerhero.owner === owner;
//     } );

//     return ownerhero
// }

// Ejercicio del profe
export const getHeroByOwner = (owner: Owner): Hero[] | undefined => {
    const ownerhero = heroes.filter( (ownerhero) => {
        return ownerhero.owner === owner;
    } );

    return ownerhero
}

// simplicidad de codigo mas corto
// export const getHeroByOwner = (owner: Owner) => 
//     heroes.filter((hero) => hero.owner == owner)