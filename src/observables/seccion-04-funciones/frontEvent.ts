import { fromEvent, Observer } from 'rxjs'; 


// fromEvent : Creates an Observable that emits events of a specific type coming from the given event target.

/**
 * Evento del DOM
 */

const src1$ = fromEvent<MouseEvent>(document, 'click');
const src2$ = fromEvent<KeyboardEvent>(document, 'keyup');

const observer:Observer<any> = {
    next: (res) => {console.log('next: ', res);},
    error: () => {console.log('ee');},
    complete: () => {console.log('w');}
}

src1$.subscribe( ({x, y}) => { // Hay que acostumbrarse a utilizar la destructuracion
    console.log( y );
    console.log( x );
});

src2$.subscribe( ({ key } ) => { // Hay que acostumbrarse a utilizar la destructuracion
    console.log( key );
});
