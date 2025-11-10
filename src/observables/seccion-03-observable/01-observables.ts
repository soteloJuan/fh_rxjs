import { Observable, Observer } from 'rxjs';

/* Esto seria como una interface */
const observer: Observer<any> = {
    next: value => console.log('siguiente [next] : ',value),
    error: error => console.warn('Error [obs]: ',error),
    complete: () => console.info('COMPLETED  [obs]:')
};

// const obs$ = Observable.create();  - Esta manera de declarar ya no se utiliza.


/*  
    Para que un observable pueda ejecutarse, tiene que haber alguien subscrito. Al menos uno tiene que estar subscrito
*/
const obs$ = new Observable<string>(subs => {

    subs.next('hola1'); /* Esto es lo que va a emitir */
    subs.next('hola1');
    subs.next('hola2');

    // Forzar un Error
    // const a = undefined;
    // a.nombre = 'jts';
    // throw new Error('Se ha generado un Error');

    subs.complete(); /*  Con esto, las siguiente emisicones no seran emitidas */
    
    subs.next('hola3');
    subs.next('hola4');

});

// obs$.subscribe( res => {
//     console.log('Respuesta : ', res);
// });

// obs$.subscribe( 
//     valor => console.log('RECEIVE NEXT : ', valor),
//     error => console.error('RECEIVE ERROR : ', error),
//     () => console.info('RECEIVE COMPLETE')
// );

obs$.subscribe( observer ); // Como podemos ver, aqui hemos declarado por aparte la acciones que se realizaran en la subscripcion por medio de un "observer"

