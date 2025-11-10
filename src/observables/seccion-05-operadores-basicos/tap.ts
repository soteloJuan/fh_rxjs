import { pipe, range, fromEvent, of, from } from 'rxjs';
import { filter, map, tap  } from 'rxjs/operators';

const numeros$ = range(1,5);

numeros$
.pipe(
    tap( (x) => { // Este operador no cambiar el flujo de la información, aunque nosotros le coloquemos un return.

        console.log('BEFORE : ',x);

    }),
    map( val => val+10),
    tap( {
        next: a => console.log('AFTER : ',a),
        complete: () => console.log('The Task is Finished')
    })
)
.subscribe( (val) => { console.log('Values', val); })
