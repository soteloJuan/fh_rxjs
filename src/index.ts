import { debounceTime, distinctUntilChanged, fromEvent, pluck, asyncScheduler } from 'rxjs';
import { throttleTime } from 'rxjs/operators';

/**
 * throttleTime - Este operador se le asigna un tiempo, y emite el valor, pero durante ese tiempo que se le asigna de espera
 * ignorara todaos los valores que este mandando el observable, hasta que haya transcurrido los minutos o tiempo asignado.
 */



const click$ = fromEvent(document, 'click');

click$
.pipe( 
    throttleTime(5_000) // Se esperara 5 milisegundos para emitir el siguiente valor, hasta entonces, no emitira ningun valor hasta que pasen el tiempo
)
// .subscribe( console.log);



// example 2 
const input = document.createElement('input');
input.placeholder = 'Enter Your Name';
document.querySelector('body').append(input);

const input$ = fromEvent<KeyboardEvent>(input, 'keyup'); 

input$
    .pipe(
        throttleTime(2_000, asyncScheduler, { // Con estas configuracion, nos enviara el primer valor y el ultimo valor
            leading: true,
            trailing: true
        }), // Aqui haremos que se espere antes de que se mande el valor
        pluck('target', 'value'),
        distinctUntilChanged()
    )
    .subscribe((result: any) => {
        console.log(result);
});
