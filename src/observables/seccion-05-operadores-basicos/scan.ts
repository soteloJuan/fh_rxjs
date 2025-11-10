// import from 'rxjs';
import { reduce, scan } from 'rxjs/operators'
import {  from } from 'rxjs';



/* EJEMPLO USANDO EL METODO QUE PROVEE JAVASCRIP */
const numbers = [1,2,3,4,5];
const totalReducer = (acumulador: number, valorActual: number) => acumulador + valorActual;


// REDUCE
// from(numbers)
// .pipe(
//     reduce( totalReducer, 0)
// )
// .subscribe( console.log);


// SCAN
from(numbers)
.pipe(
    scan( totalReducer, 0) /** A diferencia del operador reduce, el Scan te muestra cada uno de los valores que se realizan para obtener el resultado final */
)
.subscribe( console.log);


// Redux
interface Usuario {
    id?: string,
    autenticacion?: boolean,
    token?: string,
    edad?: number
}

const user: Usuario[] = [
    {
        id: 'jts1',
        autenticacion: false,
        token: null
    },
    {
        id: 'jts2',
        autenticacion: true,
        token: 'ABC'
    },
    {
        id: 'jts3',
        autenticacion: true,
        token: 'ABC123'
    }
];

