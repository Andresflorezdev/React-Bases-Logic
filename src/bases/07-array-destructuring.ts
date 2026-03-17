
const characterNames = [ 'Goku', 'Vegeta', 'Trunks' ]

const [, , trunks] = characterNames;

console.log({ trunks});

const returnsArrayFn = () => {
    return ['ABC', 123] as const;
}

const [ letters, numbers ] = returnsArrayFn();

console.log(letters, numbers);

// Tarea
// con funcion
function useState1(name:string) {
    return [name, (anonimo: string)=> console.log(anonimo)] as const;
}

const [name1, setName2] = useState1('Goku');
console.log(name1);       // Goku
setName2('Vegeta');       // Imprime "Vegeta"

// con constante
const useState2 = (value: string) => {
    return [value, (newValue: string) => console.log(newValue)] as const
}

const [name, setName] = useState2('Goku');
console.log(name);       // Goku
setName('Vegeta2');    