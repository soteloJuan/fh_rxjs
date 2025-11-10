import { async, asyncScheduler } from 'rxjs';

// setTimeout(() => {},3_000);
// setInterval(() => {},3_000);

const saludar = () => console.log('hello world');

const saludar2 = (nombre: string) => console.log(`how are you ${nombre}`);

// asyncScheduler.schedule(saludar, 10_000);

// asyncScheduler.schedule(saludar2, 5_000,); // De esta manera le pasamos el valor que nos pide la función. Si se quisiera enviar mas datos, entonces se tiene que enviar un objeto


const subs$ = asyncScheduler.schedule(function(state){ // Esto regresa un Subscription

    console.log('STATE : ',state);

    this.schedule(state + 1, 1_000) // EL primer valor es la sumatoria, el segundo es el interrvalo con el que transcurrira el la iteracion

},5_000, 0);// Aqui recibe dos valores. 1. Es el tiempo de intervalo con el que va a empezar, 2. Es el valor inicial del contador


// setTimeout(() => {

//     subs$.unsubscribe(); // DE esta manera tradicional lo podemos parar

// }, 15_000 );

asyncScheduler.schedule(() => subs$.unsubscribe(), 15_000); // Tambien lo podemos parar de esta otra manera
