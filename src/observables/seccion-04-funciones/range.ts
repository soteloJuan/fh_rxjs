import { of, range, asyncScheduler } from 'rxjs';

// asyncScheduler  - De esta manera podemos convertir a nuestro codigo en asincrono.

// const src$ = of(1,2,3,4,5);
const src$ = range(5,5, asyncScheduler);

console.log('start');
src$.subscribe(res => console.log(res))
console.log('end');

