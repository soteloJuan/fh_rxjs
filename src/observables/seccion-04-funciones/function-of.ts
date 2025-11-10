import { of } from 'rxjs';

const testFunction = () => {
    console.log('helllo');
    return 'hello from function'
}

// const obs$ = of(1,2,3,4,5,6);
// const obs2$ = of([1,2,3,4,5,6]);
const obs3$ = of([1,2,3,4,5,6],123, {a:1, b:2}, testFunction(),true, Promise.resolve);

obs3$.subscribe( 
    (resulte) => {console.log('next:', resulte);},
    null,
    () => console.log('Terminamos la secuecia.!')
);

/**
 * 
 * of  <~~deprected~~>: Emitira una serie de valores de manera sincrona.
 * 
 */
