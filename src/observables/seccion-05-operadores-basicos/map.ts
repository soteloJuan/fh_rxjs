import { pipe, range, fromEvent } from 'rxjs';
import { map  } from 'rxjs/operators';



/* EXAMPLE ONE */

const range$ = range(1, 10);

// range$
// .pipe(
//     map( (val, index) => { // Recibe el dato que sea que este mandando el observable y el segundo parametro es el index.

//         console.log('This is de old value: ', val);
//         console.log('INDEX : ', index);
//         return val*10;
//     })
// )
// .subscribe( (result) => {
//     console.log('Final Value : ', result);
// });


/* EXAMPLE TWO*/


const keyup$ = fromEvent<KeyboardEvent>(document, 'keyup');

keyup$
.pipe(
    map( (values) => {

        return values.key;
    })
)
.subscribe( (val) => {

    console.log('MAP : ', val);

});
