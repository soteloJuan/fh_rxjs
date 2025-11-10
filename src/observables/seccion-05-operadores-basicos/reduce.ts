// import from 'rxjs';
import { reduce, take } from 'rxjs/operators'
import { interval } from 'rxjs';



/* EJEMPLO USANDO EL METODO QUE PROVEE JAVASCRIP */
const numbers = [1,2,3,4,5];
const totalReducer = (acumulador: number, valorActual: number) => {
    return acumulador + valorActual;
};
const total = numbers.reduce(totalReducer, 20); // Recibe un callback y el numero inicial

// console.log('Total Arr : ', total);

interval(1_000)
.pipe(
    take(6), // ESte operador solo tomara los 4 primeros valores
    reduce(totalReducer, 0) // Al igual que en javascript, requiere del callback y tambien de un valor inicial. Sino se inicializa, el valor siempre comenzara en "0"
)
.subscribe( {
    next: val => console.log('next : ', val),
    complete: () => console.log('COMPLETE')
});
