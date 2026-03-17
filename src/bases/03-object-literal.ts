interface Person {
    name: string;
    lastName: string;
    age: number;
    address: Address
}

interface Address {
    postalcode: string,
        city: string
}

const iroman: Person = {
    name: 'Felipe',
    lastName: 'Florez',
    age: 19,
    address: {
        postalcode: 'ABC123',
        city: 'New York'
    }
};


console.log(iroman);

// const spiderman = structuredClone(iroman)

// spiderman.name = 'Peter';
// spiderman.lastName = 'Parket';
// spiderman.age = 22;
// spiderman.address.city = 'San Juan';

// console.log(iroman, spiderman);


