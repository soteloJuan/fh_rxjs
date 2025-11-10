import { Observable, Observer, subscribeOn } from 'rxjs';

/*
    subscription and Unsubscription
 */

const observer: Observer<any> = {
    next: value => console.log('NEXT [next] : ',value),
    error: error => console.warn('ERROR [obs]: ',error),
    complete: () => console.info('COMPLETED  [obs]:')
};

const intervalo$ = new Observable<any>( (subscriber) => {
    let  i = 0;
    let data:Array<any> = [];
    
    const interval = setInterval(() => {
        i++,

        data = ['hola', i ];
        subscriber.next(data);
        console.log(i);


    },1000);


    return () => { /* Aqui en el return es donde destruimos nuestro nuestro observables al momento de que uno de nuestros, subscription se desuscriben  */

        clearInterval(interval);
        console.log('intervalo destruido');
    };
});

const subscription = intervalo$.subscribe( (res) => {});

setTimeout (() => {

    subscription.unsubscribe();
    console.log("completado : ");

}, 5000);
