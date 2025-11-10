import { timer, Observer} from 'rxjs';

const observer: Observer<any> = {

    next: val => console.log('Values Of TIMER : ',val),
    error: null,
    complete: () => console.log('COMPLETE')
};

const hoyEn15: Date = new Date(); // A este le agregamos en 15 segundos

hoyEn15.setSeconds(hoyEn15.getSeconds() + 10);


const timer$ = timer(10_000,2_000);

const timer2$ = timer(hoyEn15); // De esta manera le podemos asignar una fecha, y se ejecutara en el momento indicado

/* En la lina de arriba lo que se esta indicando, es que se esperara 10_000 milisegundos para empezar a contar, despues
una vez que haya terminado, empezara a mostrar los numeros cada 2,000 milisegundos */

console.log('START');
// interval$.subscribe( observer );
timer2$.subscribe(observer);

console.log('END');
