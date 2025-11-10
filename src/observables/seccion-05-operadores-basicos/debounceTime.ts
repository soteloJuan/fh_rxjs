import { debounceTime, distinctUntilChanged, fromEvent, pluck } from 'rxjs';

const click$ = fromEvent(document, 'click');

// click$
// .pipe( 
//     debounceTime(5_000) // Con este operador lo que estamos realizando es que se espere unos segundo antes de pasar a la siguiente acción.
// )
// .subscribe( console.log);

// example 2 

const input = document.createElement('input');
input.placeholder = 'Enter Your Name';
document.querySelector('body').append(input);

const input$ = fromEvent<KeyboardEvent>(input, 'keyup'); // Aqui estamos al pendiente del input cuando suelte una tecla
input$
.pipe(
    debounceTime(2_000), // Aqui haremos que se espere antes de que se mande el valor
    pluck('target', 'value'),
    distinctUntilChanged() // Este detecta si el valor ha sido emitido anteriormente, para que de esta manera no lo vuelva a emitir
)
.subscribe((result:any) => {
    console.log(result);
});
