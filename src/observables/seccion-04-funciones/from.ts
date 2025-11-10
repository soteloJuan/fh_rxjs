import { from, Observer, of, scheduled } from 'rxjs';

/**
 * of = Toma argumentso y genera una secuencia 
 * from = array, promise, iterable, observable
 */

const observer = {

    next: val => console.log('NEXT : ',val),
    complete: () => console.log('Complete ')

};

const miGenerador = function*(){ // Esta es un funcion generadora.
    yield 1;
    yield 2;
    yield 3;
    yield 4;
    yield 5;
};

const miIterable = miGenerador();
// for(let id of miIterable){
//     console.log(id);
// }

from(miIterable).subscribe(observer);



//const source$ = from([1,2,3,4,5]); // Emite cada uno de los valores del Array
//const source$ = from('juan') // Emite cada uno de los valores del Array

//const source2$ = of(...[1,2,3,4,5]); // Emite solo un valor que es el Array
//const source$ = of('juan'); // Emite solo un valor que es el Array

const source$ = from(fetch(('https://jsonplaceholder.typicode.com/todos/1')));

// source$.subscribe( async(res) => {
//     const result = await res.json();
//     console.log('json : ', result);

// });




