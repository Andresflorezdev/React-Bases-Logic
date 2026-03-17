
const person = {
    name: 'Tony',
    age: 45,
    key: 'Ironman',
};

// const name = person.name;
// const age = person.age;
// const key = person.key;

const { name:IronmanName, age, key } = person;

console.log({ key, IronmanName, age });

interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;
}

const useContex = ({key, name, age, rank = 'sin rango'}: Hero ) => {

    return {
        keyName: key,
        user: {
            name,
            age
        },
        rank: rank
    }
}

const {rank, keyName, user /*user: {name}*/  } = useContex(person);

const { name } = user

console.log({ rank, keyName, user: name });

