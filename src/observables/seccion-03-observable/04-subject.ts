import { Observable, Observer, Subject } from 'rxjs';

/**
 * SUBJECT : An RxJS Subject is a special type of Observable that allows values to be multicasted to many Observers.
 * While plain Observables are unicast (each subscribed Observer owns an independent execution of the Observable),
 * Subjects are multicast.
 */

const observer: Observer<any> = {
    next: value => console.log('NEXT [next] : ',value),
    error: error => console.warn('ERROR [obs]: ',error),
    complete: () => console.info('COMPLETED  [obs]:')
};

const interval$ = new Observable<number>( (subs) => {

    const intervalID = setInterval( () => {
        subs.next( Math.round(Math.random()*100) );
    }, 1_000);

    return () => {
        clearInterval(intervalID);
        console.log(' DESTROYED INTERVAL ');
    };

});

// const subs1 = interval$.subscribe( (res) => {console.log('R1 : ', res); });
// const subs2 = interval$.subscribe( (res) => {console.log('R2 : ', res); });

/** 
 * 1 - Casteo Multimple
 * 2 - Tambien es un Observer
 * 3 - Mext, Error y complete
*/


const subject$ = new Subject();  // Aqyu creamos nuestro subject
const intervalSubject = interval$.subscribe( subject$ ); // Le pasamos observable el valor

const subs1 = subject$.subscribe( observer); // De esta manera todos los que esten subscrito, obtendran el mismo valor
const subs2 = subject$.subscribe( observer);

setTimeout(() => {

    /**
     * Cuando la data es producida por el obervable en si mismo, es considerado un "Cold Observable". Pero cuando la data es producida
     * "FUERA" del observable es llamado "Hot Observable".
     * 
     * Como podemos ver, un "SUBJECT" tiene las mismas propiedades que un Observable corriente y normal.
     */


    subject$.next(1_000_000);

    subject$.complete();
    console.log('DONE COMPLETE');
    intervalSubject.unsubscribe();

},5_000);
