import { Observable, Observer, subscribeOn, Subscriber } from 'rxjs';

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
    
    setTimeout(() => {

        subscriber.complete(); /* Esta sera la parada de aquellos que esten subscritos a nuestro observable */

    }, 4000);

    return () => { /* Aqui en el return es donde destruimos nuestro nuestro observables al momento de que uno de nuestros, subscription se desuscriben  */

        clearInterval(interval);
        console.log('intervalo DESTRUIDO');
    };
});

const subscription1: any = intervalo$.subscribe(observer);
const subscription2: any = intervalo$.subscribe(observer);
const subscription3: any = intervalo$.subscribe(observer);


/* De la siguiente manera cuado se ejecute el unsubscribe por parte de subscription1, tambien le pasara el mismo efecto a las otras 
    subscription2 y subscription3 */
subscription1.add( subscription2 )
            .add( subscription3 );

setTimeout (() => {

    subscription1.unsubscribe();
    console.log(" COMPLETADO TIMEOUT");

}, 8000);
