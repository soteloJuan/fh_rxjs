import { pipe, range, fromEvent, of, from } from 'rxjs';
import { filter, map  } from 'rxjs/operators';


// range(1, 10)
// .pipe( 
//     filter( val => val%2 === 1)
// )
// .subscribe(console.log);


// range(1,10)
// .pipe(
//     filter ( (val, index) => {
//         console.log('index : ', index);
//         return val%2 === 1;
//     })
// ).subscribe( console.log );


// range(1,10)
// .pipe(
//     filter ( (val, index) => {
//         console.log('index : ', index);
//         return val%2 === 1;
//     })
// ).subscribe( console.log );

interface Personajes {
    tipo: string,
    nombre: string
}

const personajes: Personajes[] = [
    {
        tipo: "heroe",
        nombre: "batman"
    },
    {
        tipo: "heroe",
        nombre: "superman"
    },
    {
        tipo: "villano",
        nombre: "wason"
    }
];


// from(personajes)
// .pipe(
//     filter( (valP: Personajes) => valP.tipo === 'heroe')
// )
// .subscribe(console.log);


const keyup$ = fromEvent<KeyboardEvent>(document, 'keyup')
.pipe(
    map( event => event.code),
    filter( code => code === 'Space')
)

keyup$.subscribe(console.log);

