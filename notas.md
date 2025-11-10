# Notas


## Introducción  Teorica.

¿ Por que usar la programacion rectiva?
* Porque todos quieren información en tiempo real.

¿ Cuando usar RX?
  * Cuando se trabaje con Eventos en la interfaz de usuario.
  * Cuando es necesrio notidicar sobre cambios en objetos.
  * Comunicaciones por sockets.
  * Cuando necesitamos trabajar con flujos de información(Streams)


Las piezas fundamentales de la programación reactiva.
* Observables:
  * Son la fuente de información.
  * Puede emitir multiples valores, sólo uno o ninguno.
  * Puede emitir errores.
  * Puede ser infinitos, finitos.(Completarse)
  * Puede ser síncronos o asíncronos.(Pero su fuerte es ser tranbajar de manera asincrono)
* Subscribers
  * Se subscriben a un observable, es decir, estar pendiente de lo que realizan el observable.
  * Consumen/observan la data del observable.
  * Pueden recibir los errores y eventos del observable.
  * Desconocen todo lo que se encuentra detrás del obervable.
* Operators.
  * Usados para transformar Observables(map, group, scan...)
  * Usados para filtrar observables(filter, distinct, skip, debounce...)
  * Usados para combinar observables
  * Usados para crear nuevos observables


Beneficios de la programación *Reactiva*
1. Evitar el  "Callback Hell".
2. Trabajar de forma simple tareas sincrónicas y asíncronas.
3. Uso de operadores para reducir y simplicar el trabajo.
4. Es facil transformar los flujos(streams) de información.
5. Código más limpio y facil de leer.
6. Fácil de implementar.
7. Fácil anexar procedimientos sin alterar el producto final.


¿ Que es Observer pattern done right ?
ReactiveX is a combination of the best ideas from the *Observer Pattern*, the *Iterator pattern*, and *funtional programming*.
En resumen seria:
* Observer Patter: Notificar cuando suceden cambios.
* Iterator Pattern: Poder ejecutar operaciones secuenciales.
* Programación funcional: Tener funciones con tareas específicas que reciban argumentos y no muten la información.





## Sección 4 Funciones para crear Observables.

**of**  <~~deprected~~>: Emitira una serie de valores de manera sincrona.
**fromEvent<Event>** : Creates an Observable that emits events of a specific type coming from the given event target.
**range()** : Creates an Observable that emits a sequence of numbers within a specified range. El primer valor es opcional ya que comenzara en "0". El segundo valor indica hasta que numero se ejecutara.
**interval** : Creates an Observable that emits sequential numbers every specified interval of time, on a specified SchedulerLike.
**asyncScheduler** : schedules tasks asynchronously, by putting them on the JavaScript event loop queue. It is best used to delay tasks in time or to schedule tasks repeating in intervals.



## Sección 5 Operadores basicos.

**map** : Applies a given project function to each value emitted by the source Observable, and emits the resulting values as an Observable.
**filter** : Filter items emitted by the source Observable by only emitting those that satisfy a specified predicate.
**tap** : Used to perform side-effects for notifications from the source observable
**reduce** : Applies an accumulator function over the source Observable, and returns the accumulated result when the source completes, given an optional seed value.



## Sección 7 Operadores que trabajan con el Tiempo

**debounceTime** : Emits a notification from the source Observable only after a particular time span has passed without another source emission.
**debounceTime** : Emits a value from the source Observable, then ignores subsequent source values for duration milliseconds, then repeats this process.




