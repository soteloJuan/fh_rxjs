import { fromEvent } from 'rxjs';
import { map } from 'rxjs/operators';

const texto = document.createElement('div');
const txt = 'juan toribio sotelo';


texto.innerHTML= `
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum lacinia tincidunt nisi. In mattis lobortis interdum. Integer fringilla felis non ultricies finibus. Curabitur bibendum mi eget eros euismod tristique. Duis interdum, ante id dignissim accumsan, dui dui ultricies turpis, vel suscipit orci lectus non nulla. Aenean id felis odio. Nullam ac nulla porttitor, tempus dolor non, condimentum dui. Donec posuere enim lectus, vitae vehicula justo egestas id. Morbi condimentum egestas urna et sodales. Praesent pellentesque sit amet ex imperdiet dictum. Nunc ullamcorper lectus non dolor maximus venenatis. Maecenas auctor, massa ac tristique cursus, ante mi interdum odio, in mattis eros metus at risus. Morbi eu lectus hendrerit, blandit leo nec, pellentesque mauris. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; In id mattis urna. Aenean dapibus tortor suscipit arcu tristique, et mattis dolor dignissim.

Fusce fringilla sagittis euismod. Duis lobortis ultricies risus. Suspendisse quis lectus vel purus porta suscipit non non enim. Maecenas placerat nulla vitae libero commodo consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Nulla porta massa non tortor pellentesque, vel vehicula magna lacinia. Phasellus condimentum odio eu est auctor viverra. Nulla quis dictum augue, in pulvinar ex. Nullam convallis eros eu mauris tincidunt maximus. Etiam varius ligula lectus, a egestas dolor consequat in.

Nunc tempus posuere dui sit amet elementum. Donec ultricies, nulla vel dictum aliquam, purus felis congue risus, in euismod risus dui at lorem. Nullam eget egestas odio, a molestie ipsum. Integer porta nunc quis lorem tincidunt mattis a id justo. Maecenas in urna sit amet augue tincidunt lobortis eu vel lectus. Cras fermentum arcu nec magna luctus, in molestie lacus pharetra. Suspendisse aliquam lacus id imperdiet molestie.

Maecenas faucibus fringilla purus quis feugiat. Praesent rhoncus quam quis libero viverra, quis auctor massa tempor. Maecenas ut nulla ac nulla rhoncus vulputate non eu metus. Duis mattis sodales quam, vitae pellentesque diam mattis eget. Nullam non risus mi. Fusce ut nisi neque. Sed placerat libero urna, eget fermentum mauris mattis sit amet. Proin ac volutpat arcu. Pellentesque vitae augue ante. Quisque semper sagittis velit, quis vestibulum elit dapibus gravida. Nunc lacinia mi non fermentum sollicitudin. Suspendisse sed nunc a mi mattis ullamcorper.

Quisque vitae odio ac odio luctus dictum. Morbi non augue eu tortor cursus placerat luctus vel orci. Nullam euismod dictum magna, in posuere urna pellentesque placerat. Nam vestibulum diam a efficitur ullamcorper. Aliquam erat volutpat. In varius pretium urna, ac egestas tellus venenatis ac. Morbi sagittis, arcu at condimentum faucibus, augue eros placerat lacus, a feugiat ante est non risus. Mauris ultrices ante sit amet orci vehicula laoreet. Mauris vel tortor in turpis dictum ullamcorper quis ut odio. Cras arcu neque, imperdiet vitae pellentesque a, varius vel justo. Quisque sagittis nibh vel luctus ullamcorper. Proin elementum eleifend tempus. Phasellus aliquam mollis nunc, nec rutrum lacus tincidunt id. Nulla malesuada nec metus posuere rutrum.

Nullam vitae placerat neque, sit amet porta arcu. Cras viverra, massa non porta sagittis, orci diam porttitor ex, quis consequat ante ipsum ut erat. Nulla quis tincidunt eros. Aenean ultrices tincidunt sem ut luctus. Phasellus odio velit, iaculis a odio at, ullamcorper malesuada risus. Proin non metus eros. Curabitur iaculis ac est non tincidunt. Fusce laoreet scelerisque neque ac mattis.

Etiam at ex dolor. Ut aliquam urna at purus pulvinar, in varius mauris lobortis. Quisque posuere, lectus vitae sagittis lobortis, tortor dolor porta orci, vitae faucibus nibh felis nec quam. Aliquam in lobortis neque. Mauris mi felis, fermentum vitae rutrum ac, faucibus maximus tortor. Mauris volutpat erat libero, quis consequat nulla sollicitudin vel. Aenean tempus augue id ligula placerat dictum. Nam et posuere orci. Etiam quis ante volutpat, rhoncus quam quis, porttitor ligula. Curabitur vehicula a ipsum a mollis. Praesent molestie dignissim tristique.

Pellentesque sed accumsan mi. Quisque sem velit, ornare quis justo sit amet, sollicitudin dapibus quam. Praesent semper tortor sapien, eget venenatis nunc tristique sed. Nam a neque mauris. Donec tempor bibendum aliquam. In nec dapibus velit. Morbi ut nisl vestibulum, blandit nunc nec, lacinia ligula. Nullam fermentum eros nunc, id consectetur purus placerat sed. Nunc et est quis felis gravida ultrices. Aliquam iaculis vehicula mauris venenatis sagittis. Morbi pharetra lorem turpis.

Aenean at lorem in justo iaculis feugiat at et mauris. Suspendisse luctus nec mauris at mattis. Cras ac ex ultrices, eleifend metus sed, tempor eros. Duis id sem ut nibh tristique fermentum tincidunt ut orci. Sed tortor augue, dapibus at dapibus eget, efficitur nec arcu. Nulla ultrices ultrices ante non pretium. Vestibulum efficitur enim et diam ultricies cursus. Maecenas eleifend volutpat sem sed lobortis. Maecenas ultricies tortor sit amet porta feugiat. Suspendisse libero quam, suscipit eu tellus vel, fermentum pretium elit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec ut leo sit amet tellus porta consectetur.

Sed condimentum, purus id congue rhoncus, nunc ante sollicitudin enim, non finibus felis ligula non justo. Quisque iaculis, dolor quis finibus venenatis, enim nunc molestie sapien, eget tincidunt arcu ipsum at magna. Proin pellentesque sem et tempor condimentum. Vestibulum vel sodales ante. Phasellus sit amet cursus orci. Nullam aliquet erat sit amet purus cursus, quis molestie felis vestibulum. Morbi enim elit, vehicula eget porta sed, eleifend vitae nibh.
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum lacinia tincidunt nisi. In mattis lobortis interdum. Integer fringilla felis non ultricies finibus. Curabitur bibendum mi eget eros euismod tristique. Duis interdum, ante id dignissim accumsan, dui dui ultricies turpis, vel suscipit orci lectus non nulla. Aenean id felis odio. Nullam ac nulla porttitor, tempus dolor non, condimentum dui. Donec posuere enim lectus, vitae vehicula justo egestas id. Morbi condimentum egestas urna et sodales. Praesent pellentesque sit amet ex imperdiet dictum. Nunc ullamcorper lectus non dolor maximus venenatis. Maecenas auctor, massa ac tristique cursus, ante mi interdum odio, in mattis eros metus at risus. Morbi eu lectus hendrerit, blandit leo nec, pellentesque mauris. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; In id mattis urna. Aenean dapibus tortor suscipit arcu tristique, et mattis dolor dignissim.

Fusce fringilla sagittis euismod. Duis lobortis ultricies risus. Suspendisse quis lectus vel purus porta suscipit non non enim. Maecenas placerat nulla vitae libero commodo consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Nulla porta massa non tortor pellentesque, vel vehicula magna lacinia. Phasellus condimentum odio eu est auctor viverra. Nulla quis dictum augue, in pulvinar ex. Nullam convallis eros eu mauris tincidunt maximus. Etiam varius ligula lectus, a egestas dolor consequat in.

Nunc tempus posuere dui sit amet elementum. Donec ultricies, nulla vel dictum aliquam, purus felis congue risus, in euismod risus dui at lorem. Nullam eget egestas odio, a molestie ipsum. Integer porta nunc quis lorem tincidunt mattis a id justo. Maecenas in urna sit amet augue tincidunt lobortis eu vel lectus. Cras fermentum arcu nec magna luctus, in molestie lacus pharetra. Suspendisse aliquam lacus id imperdiet molestie.

Maecenas faucibus fringilla purus quis feugiat. Praesent rhoncus quam quis libero viverra, quis auctor massa tempor. Maecenas ut nulla ac nulla rhoncus vulputate non eu metus. Duis mattis sodales quam, vitae pellentesque diam mattis eget. Nullam non risus mi. Fusce ut nisi neque. Sed placerat libero urna, eget fermentum mauris mattis sit amet. Proin ac volutpat arcu. Pellentesque vitae augue ante. Quisque semper sagittis velit, quis vestibulum elit dapibus gravida. Nunc lacinia mi non fermentum sollicitudin. Suspendisse sed nunc a mi mattis ullamcorper.

Quisque vitae odio ac odio luctus dictum. Morbi non augue eu tortor cursus placerat luctus vel orci. Nullam euismod dictum magna, in posuere urna pellentesque placerat. Nam vestibulum diam a efficitur ullamcorper. Aliquam erat volutpat. In varius pretium urna, ac egestas tellus venenatis ac. Morbi sagittis, arcu at condimentum faucibus, augue eros placerat lacus, a feugiat ante est non risus. Mauris ultrices ante sit amet orci vehicula laoreet. Mauris vel tortor in turpis dictum ullamcorper quis ut odio. Cras arcu neque, imperdiet vitae pellentesque a, varius vel justo. Quisque sagittis nibh vel luctus ullamcorper. Proin elementum eleifend tempus. Phasellus aliquam mollis nunc, nec rutrum lacus tincidunt id. Nulla malesuada nec metus posuere rutrum.

Nullam vitae placerat neque, sit amet porta arcu. Cras viverra, massa non porta sagittis, orci diam porttitor ex, quis consequat ante ipsum ut erat. Nulla quis tincidunt eros. Aenean ultrices tincidunt sem ut luctus. Phasellus odio velit, iaculis a odio at, ullamcorper malesuada risus. Proin non metus eros. Curabitur iaculis ac est non tincidunt. Fusce laoreet scelerisque neque ac mattis.

Etiam at ex dolor. Ut aliquam urna at purus pulvinar, in varius mauris lobortis. Quisque posuere, lectus vitae sagittis lobortis, tortor dolor porta orci, vitae faucibus nibh felis nec quam. Aliquam in lobortis neque. Mauris mi felis, fermentum vitae rutrum ac, faucibus maximus tortor. Mauris volutpat erat libero, quis consequat nulla sollicitudin vel. Aenean tempus augue id ligula placerat dictum. Nam et posuere orci. Etiam quis ante volutpat, rhoncus quam quis, porttitor ligula. Curabitur vehicula a ipsum a mollis. Praesent molestie dignissim tristique.

Pellentesque sed accumsan mi. Quisque sem velit, ornare quis justo sit amet, sollicitudin dapibus quam. Praesent semper tortor sapien, eget venenatis nunc tristique sed. Nam a neque mauris. Donec tempor bibendum aliquam. In nec dapibus velit. Morbi ut nisl vestibulum, blandit nunc nec, lacinia ligula. Nullam fermentum eros nunc, id consectetur purus placerat sed. Nunc et est quis felis gravida ultrices. Aliquam iaculis vehicula mauris venenatis sagittis. Morbi pharetra lorem turpis.

Aenean at lorem in justo iaculis feugiat at et mauris. Suspendisse luctus nec mauris at mattis. Cras ac ex ultrices, eleifend metus sed, tempor eros. Duis id sem ut nibh tristique fermentum tincidunt ut orci. Sed tortor augue, dapibus at dapibus eget, efficitur nec arcu. Nulla ultrices ultrices ante non pretium. Vestibulum efficitur enim et diam ultricies cursus. Maecenas eleifend volutpat sem sed lobortis. Maecenas ultricies tortor sit amet porta feugiat. Suspendisse libero quam, suscipit eu tellus vel, fermentum pretium elit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec ut leo sit amet tellus porta consectetur.

Sed condimentum, purus id congue rhoncus, nunc ante sollicitudin enim, non finibus felis ligula non justo. Quisque iaculis, dolor quis finibus venenatis, enim nunc molestie sapien, eget tincidunt arcu ipsum at magna. Proin pellentesque sem et tempor condimentum. Vestibulum vel sodales ante. Phasellus sit amet cursus orci. Nullam aliquet erat sit amet purus cursus, quis molestie felis vestibulum. Morbi enim elit, vehicula eget porta sed, eleifend vitae nibh.
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum lacinia tincidunt nisi. In mattis lobortis interdum. Integer fringilla felis non ultricies finibus. Curabitur bibendum mi eget eros euismod tristique. Duis interdum, ante id dignissim accumsan, dui dui ultricies turpis, vel suscipit orci lectus non nulla. Aenean id felis odio. Nullam ac nulla porttitor, tempus dolor non, condimentum dui. Donec posuere enim lectus, vitae vehicula justo egestas id. Morbi condimentum egestas urna et sodales. Praesent pellentesque sit amet ex imperdiet dictum. Nunc ullamcorper lectus non dolor maximus venenatis. Maecenas auctor, massa ac tristique cursus, ante mi interdum odio, in mattis eros metus at risus. Morbi eu lectus hendrerit, blandit leo nec, pellentesque mauris. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; In id mattis urna. Aenean dapibus tortor suscipit arcu tristique, et mattis dolor dignissim.

Fusce fringilla sagittis euismod. Duis lobortis ultricies risus. Suspendisse quis lectus vel purus porta suscipit non non enim. Maecenas placerat nulla vitae libero commodo consequat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Nulla porta massa non tortor pellentesque, vel vehicula magna lacinia. Phasellus condimentum odio eu est auctor viverra. Nulla quis dictum augue, in pulvinar ex. Nullam convallis eros eu mauris tincidunt maximus. Etiam varius ligula lectus, a egestas dolor consequat in.

Nunc tempus posuere dui sit amet elementum. Donec ultricies, nulla vel dictum aliquam, purus felis congue risus, in euismod risus dui at lorem. Nullam eget egestas odio, a molestie ipsum. Integer porta nunc quis lorem tincidunt mattis a id justo. Maecenas in urna sit amet augue tincidunt lobortis eu vel lectus. Cras fermentum arcu nec magna luctus, in molestie lacus pharetra. Suspendisse aliquam lacus id imperdiet molestie.

Maecenas faucibus fringilla purus quis feugiat. Praesent rhoncus quam quis libero viverra, quis auctor massa tempor. Maecenas ut nulla ac nulla rhoncus vulputate non eu metus. Duis mattis sodales quam, vitae pellentesque diam mattis eget. Nullam non risus mi. Fusce ut nisi neque. Sed placerat libero urna, eget fermentum mauris mattis sit amet. Proin ac volutpat arcu. Pellentesque vitae augue ante. Quisque semper sagittis velit, quis vestibulum elit dapibus gravida. Nunc lacinia mi non fermentum sollicitudin. Suspendisse sed nunc a mi mattis ullamcorper.

Quisque vitae odio ac odio luctus dictum. Morbi non augue eu tortor cursus placerat luctus vel orci. Nullam euismod dictum magna, in posuere urna pellentesque placerat. Nam vestibulum diam a efficitur ullamcorper. Aliquam erat volutpat. In varius pretium urna, ac egestas tellus venenatis ac. Morbi sagittis, arcu at condimentum faucibus, augue eros placerat lacus, a feugiat ante est non risus. Mauris ultrices ante sit amet orci vehicula laoreet. Mauris vel tortor in turpis dictum ullamcorper quis ut odio. Cras arcu neque, imperdiet vitae pellentesque a, varius vel justo. Quisque sagittis nibh vel luctus ullamcorper. Proin elementum eleifend tempus. Phasellus aliquam mollis nunc, nec rutrum lacus tincidunt id. Nulla malesuada nec metus posuere rutrum.

Nullam vitae placerat neque, sit amet porta arcu. Cras viverra, massa non porta sagittis, orci diam porttitor ex, quis consequat ante ipsum ut erat. Nulla quis tincidunt eros. Aenean ultrices tincidunt sem ut luctus. Phasellus odio velit, iaculis a odio at, ullamcorper malesuada risus. Proin non metus eros. Curabitur iaculis ac est non tincidunt. Fusce laoreet scelerisque neque ac mattis.

Etiam at ex dolor. Ut aliquam urna at purus pulvinar, in varius mauris lobortis. Quisque posuere, lectus vitae sagittis lobortis, tortor dolor porta orci, vitae faucibus nibh felis nec quam. Aliquam in lobortis neque. Mauris mi felis, fermentum vitae rutrum ac, faucibus maximus tortor. Mauris volutpat erat libero, quis consequat nulla sollicitudin vel. Aenean tempus augue id ligula placerat dictum. Nam et posuere orci. Etiam quis ante volutpat, rhoncus quam quis, porttitor ligula. Curabitur vehicula a ipsum a mollis. Praesent molestie dignissim tristique.

Pellentesque sed accumsan mi. Quisque sem velit, ornare quis justo sit amet, sollicitudin dapibus quam. Praesent semper tortor sapien, eget venenatis nunc tristique sed. Nam a neque mauris. Donec tempor bibendum aliquam. In nec dapibus velit. Morbi ut nisl vestibulum, blandit nunc nec, lacinia ligula. Nullam fermentum eros nunc, id consectetur purus placerat sed. Nunc et est quis felis gravida ultrices. Aliquam iaculis vehicula mauris venenatis sagittis. Morbi pharetra lorem turpis.

Aenean at lorem in justo iaculis feugiat at et mauris. Suspendisse luctus nec mauris at mattis. Cras ac ex ultrices, eleifend metus sed, tempor eros. Duis id sem ut nibh tristique fermentum tincidunt ut orci. Sed tortor augue, dapibus at dapibus eget, efficitur nec arcu. Nulla ultrices ultrices ante non pretium. Vestibulum efficitur enim et diam ultricies cursus. Maecenas eleifend volutpat sem sed lobortis. Maecenas ultricies tortor sit amet porta feugiat. Suspendisse libero quam, suscipit eu tellus vel, fermentum pretium elit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec ut leo sit amet tellus porta consectetur.

Sed condimentum, purus id congue rhoncus, nunc ante sollicitudin enim, non finibus felis ligula non justo. Quisque iaculis, dolor quis finibus venenatis, enim nunc molestie sapien, eget tincidunt arcu ipsum at magna. Proin pellentesque sem et tempor condimentum. Vestibulum vel sodales ante. Phasellus sit amet cursus orci. Nullam aliquet erat sit amet purus cursus, quis molestie felis vestibulum. Morbi enim elit, vehicula eget porta sed, eleifend vitae nibh.
`;
document.body.appendChild(texto);

const progressBar = document.createElement('div');
progressBar.setAttribute('class', 'progress-bar');
document.body.appendChild(progressBar);

// streams
const scroll$ = fromEvent(document,'scroll');

// scroll$.subscribe((value) => {
//     console.log('Scroll value : ', value);
// });


// Funcion que realice el calculo.
const calcularPorcentajeScroll = (event) => {
    const {
        clientHeight,
        scrollHeight,
        scrollTop
    } = event.target.documentElement

    return (scrollTop / (scrollHeight - clientHeight))*100;
};

const progress$ = scroll$.pipe(
    map((event:any) => calcularPorcentajeScroll(event)) // modificamos la data para que despues sea solo aplicada
);

progress$.subscribe( (porcentaje) => {
    progressBar.style.width = `${porcentaje}%`;
});
/**
 * clientHeight = En el alto de lo que se puede desplazar que nos permite nuestra pantalla sin hacer scroll.
 * 
 * scrollHeight = Es practicamente todo el html que el usuari tiene ahi.
 * 
 * 
 */
