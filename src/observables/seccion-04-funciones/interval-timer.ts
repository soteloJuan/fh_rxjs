import { interval, timer, Observer, Observable} from 'rxjs';

const observer: Observer<any> = {

    next: val => console.log('values of TIMER : ',val),
    error: null,
    complete: () => console.log('COMPLETE')
};

const interval$: Observable<number> = interval(5_000); // Siempre que empieza a emitir, empezara en "cero". Importante mencionar que es asincrono
const timer$ = timer(10_000); // ESta funcion tambien es asincrona.

console.log('START');
// interval$.subscribe( observer );
timer$.subscribe(observer);

console.log('END');
