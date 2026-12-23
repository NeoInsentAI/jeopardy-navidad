// Banco de preguntas. Cada lista tiene 15 líneas: 3 de 100, 3 de 200, 3 de 300, 3 de 400 y 3 de 500.
// Pregunta:  pregunta | correcta | incorrecta | incorrecta | dato | dibujo antes | dibujo después
// Una opción puede llevar dibujo: Oveja@oveja.   Reto: reto | cierre | dato | dibujo | segundos
const lista = t => t.trim().split('\n').map(l => l.split('|'));
const BANCO = {
p: { quien: lista(`
Es la mamá de Jesús. ¿Quién es?|María@maria|José@jose|Un rey@rey|¡Hola, María! Ella también nos quiere mucho.|maria
Es un bebé y duerme en la paja. ¿Quién es?|El Niño Jesús@bebe|La oveja@oveja|El burro@burro|¡Shhh! Está dormidito.|bebe
Dice «beee» y tiene lana suavecita. ¿Quién es?|La oveja@oveja|El camello@camello|El gallo@gallo|¡Beee! Las ovejas vivían con los pastores.|oveja
Cuidó a Jesús como un papá. ¿Quién es?|José@jose|Un ángel@angel|Un rey@rey|José protegía a Jesús y a María.|jose
Tiene alas y trae noticias de Dios. ¿Quién es?|El ángel@angel|El pastor@pastor|El rey@rey|Dios envía a sus ángeles para cuidarnos.|angel
Tiene orejas largas y dice «iii-aaa». ¿Quién es?|El burro@burro|La oveja@oveja|El camello@camello|¡Iii-aaa! Es fuerte y trabajador.|burro
Brilla en la noche y guio a los Reyes. ¿Quién es?|La estrella@estrella|El sol@sol|La vela@vela|Les mostró el camino hasta Jesús.|estrella
Lleva corona y trae un regalo. ¿Quién es?|Un Rey Mago@rey|Un pastor@pastor|José@jose|Viajó desde muy lejos.|rey
Tiene jorobas y camina por el desierto. ¿Quién es?|El camello@camello|La vaca@vaca|El burro@burro|Puede caminar mucho sin tomar agua.|camello
Cuida a las ovejas de día y de noche. ¿Quién es?|El pastor@pastor|El rey@rey|El ángel@angel|Jesús nos cuida como un buen pastor.|pastor
Dice «muuu» y nos da leche. ¿Quién es?|La vaca@vaca|El pez@pez|El gallo@gallo|¡Muuu!|vaca
Canta «quiquiriquí» cuando sale el sol. ¿Quién es?|El gallo@gallo|La oveja@oveja|El pez@pez|¡Quiquiriquí!|gallo
Se llama Gabriel y visitó a María. ¿Quién es?|Un ángel@angel|Un pastor@pastor|Un rey@rey|Le contó que iba a ser la mamá de Jesús.|angel
María fue a visitarla porque también esperaba un bebé. ¿Quién es?|Isabel@isabel|Un ángel@angel|Una oveja@oveja|Isabel era de la familia de María.|isabel
Es un santo que quería mucho a los animales. ¿Quién es?|San Francisco@francisco|Un rey@rey|José@jose|San Francisco hizo un portal con animales de verdad.|francisco`),
belen: lista(`
¿Quién nació en Belén?|Jesús@bebe|El gallo@gallo|El camello@camello|¡Por eso celebramos la Navidad!|establo|bebe
¿Dónde durmió el Niño Jesús?|En un pesebre@bebe|En un barco@barco|En la luna@luna|Era una camita con paja.|maria|bebe
¿Dónde nació Jesús?|En un establo@establo|En un barco@barco|En la luna@luna|En el establo duermen los animales.|burro|establo
Jesús nació de noche. ¿Qué vemos en el cielo de noche?|La luna@luna|El sol@sol|Un pez@pez|Y también las estrellas.|establo|luna
¿Quién cuidaba a Jesús junto a María?|José@jose|El gallo@gallo|El pez@pez|José, María y Jesús son la Sagrada Familia.|maria|jose
¿Qué animal dicen que llevó a María a Belén?|El burro@burro|El gallo@gallo|El pez@pez|Fue un viaje muy largo.|maria|burro
¿Cómo se llama el pueblo donde nació Jesús?|Belén|París|Roma|Digámoslo juntos: ¡Be-lén!|establo
¿Cuántos bebés hay en el pesebre? ¡A contar!|Uno|Tres|Cinco|Uno solito: el Niño Jesús.|bebe
¿Cómo se llama la mamá de Jesús?|María|Rosa|Elena|María también es nuestra mamá del cielo.|maria
¿Con qué abrigó María a su bebé?|Con pañales|Con un sombrero|Con unas botas|Lo envolvió con mucho cariño.|maria|bebe
¿En qué trabajaba José?|Era carpintero|Era bombero|Era piloto|Hacía cosas de madera.|jose
¿Quién le contó a María que iba a tener a Jesús?|Un ángel@angel|Un gallo@gallo|Un rey@rey|El ángel se llamaba Gabriel.|maria|angel
¿Quién es el Papá de Jesús que está en el cielo?|Dios|Un rey|Un pastor|Y también es nuestro Padre.|bebe
¿Había lugar en la posada para María y José?|No|Sí|Solo para el burro|Por eso fueron al establo.|jose|establo
¿A quién nos regaló Dios en Navidad?|A Jesús@bebe|Una campana@campana|Un barco@barco|¡Es el mejor regalo!|regalos|bebe`),
reyes: lista(`
¿Qué animales cuidaban los pastores?|Ovejas@oveja|Peces@pez|Gallos@gallo|¡Beee!|pastor|oveja
¿Qué siguieron los Reyes?|Una estrella@estrella|Un barco@barco|Una campana@campana|Brillaba muchísimo.|rey|estrella
¿Qué llevan los Reyes en la cabeza?|Una corona|Un zapato|Una olla|¡Una corona brillante!|rey
¿Cuántos Reyes Magos ponemos en el portal?|Tres|Uno|Diez|Uno, dos y tres.|rey
¿En qué animal ponemos a viajar a los Reyes?|En camello@camello|En gallo@gallo|En pez@pez|Caminaron por el desierto.|rey|camello
¿Quién les dio la noticia a los pastores?|Un ángel@angel|Un gallo@gallo|Un pez@pez|Les dijo: ¡No tengan miedo!|pastor|angel
¿Qué le llevaron los Reyes a Jesús?|Regalos@regalos|Un barco@barco|Un pez@pez|Oro, incienso y mirra.|rey|regalos
¿Cómo se pusieron los pastores al ver a Jesús?|Felices|Enojados|Aburridos|¡Muéstrenme su cara más feliz!|pastor|bebe
¿Dónde brillaba la estrella?|En el cielo|En el mar|En una caja|Miremos todos hacia arriba.|estrella
¿Cuál de estos regalos brilla y es amarillo?|El oro|El pan|La leche|Los Reyes le dieron oro al Niño.|regalos
¿Quiénes llegaron primero a ver a Jesús?|Los pastores@pastor|Los Reyes@rey|San Francisco@francisco|Fueron corriendo esa misma noche.|establo|pastor
¿Qué hacían muchos ángeles en el cielo?|Alababan a Dios|Cocinaban|Dormían|Decían: ¡Gloria a Dios!|angel
¿Cuál de estos es un Rey Mago?|Melchor|Pedro|Noé|Melchor, Gaspar y Baltasar.|rey
¿Quién viaja con Melchor y Baltasar?|Gaspar|Adán|Moisés|¡Ya están los tres!|camello|rey
¿Qué hicieron los Reyes al ver al Niño?|Se arrodillaron|Se escondieron|Se durmieron|Así le mostraron que lo querían.|rey|bebe`),
fiesta: lista(`
¿De quién es el cumpleaños en Navidad?|De Jesús@bebe|Del camello@camello|Del gallo@gallo|¡Feliz cumpleaños, Jesús!|estrella|bebe
¿Qué encendemos en la corona de Adviento?|Velas@vela|Barcos@barco|Peces@pez|Las encienden los grandes.|corona|vela
¿Qué ponemos en la punta del árbol?|Una estrella@estrella|Un pez@pez|Un burro@burro|Como la estrella de Belén.|arbol|estrella
¿Qué suena «tilín, tilán»?|La campana@campana|El árbol@arbol|La luna@luna|¡Tilín, tilán!|iglesia|campana
¿Qué adornamos con luces y bolitas?|El árbol@arbol|El gallo@gallo|El barco@barco|¡Qué lindo queda!|estrella|arbol
¿A dónde vamos a misa?|A la iglesia@iglesia|A un barco@barco|A la luna@luna|Es la casa de Dios.|campana|iglesia
¿Cuántas velas tiene la corona? ¡A contar!|Cuatro|Una|Diez|Una, dos, tres y cuatro.|corona
¿En qué mes es Navidad?|En diciembre|En mayo|En agosto|El 25 de diciembre.|arbol
¿Qué decimos al saludar en Navidad?|¡Feliz Navidad!|¡Feliz zapato!|¡Buenos días, burro!|Digámoslo todos bien fuerte.|campana
¿Qué palabra decimos al terminar de rezar?|Amén|Gol|Hola|Amén quiere decir «así sea».|angel
¿Qué armamos en casa para recordar a Jesús?|Un portal@establo|Un barco@barco|Una luna@luna|Con María, José y el Niño.|estrella|establo
¿Cómo se llaman las canciones de Navidad?|Villancicos|Pantuflas|Recetas|¿Cuál es su favorito?|campana|angel
¿Cómo se llama el tiempo en que esperamos a Jesús?|Adviento|Carnaval|Verano|Son cuatro domingos.|corona
¿Qué hacemos con la mano al empezar a rezar?|La señal de la cruz|Un puño|Cosquillas|Hagámosla juntos, despacito.|iglesia
¿Qué regalo no se compra en una tienda?|El amor@corazon|Un barco@barco|Una campana@campana|¡Y se regala con abrazos!|regalos|corazon`),
retos: lista(`
Hagan como la oveja.|¡Beee!|¡Qué lindo rebaño!|oveja|10
Hagan como el burro.|¡Iii-aaa!|¡Listos para ir a Belén!|burro|10
Canten como el gallo.|¡Quiquiriquí!|¡Despertaron a todos!|gallo|10
Brillen como estrellas: abran y cierren las manos.|¡Cuánta luz!|Los Reyes ya ven el camino.|estrella|10
Vuelen despacito como ángeles.|¡Qué lindas alas!|Los ángeles traen buenas noticias.|angel|15
Caminen lento como camellos.|¡Llegaron!|Los Reyes necesitaron mucha paciencia.|camello|15
Duerman como el Niño Jesús, sin hacer ruido.|¡Shhh!|¡Qué bien durmieron!|bebe|10
Denle un abrazo a alguien de su equipo.|¡Qué rico abrazo!|A Jesús le gusta que nos queramos.|corazon|10
Caminen como reyes con una corona grande.|¡Majestades!|¿Quién fue Melchor?|rey|15
Canten la canción de Navidad que más les guste.|¡Bravo!|Cantar también es rezar.|angel|40
Muevan todo el cuerpo como campanas.|¡Tilín, tilán!|¡Anunciaron la Navidad!|campana|15
Busquen y toquen algo rojo.|¡Lo encontraron!|El rojo es un color muy navideño.|arbol|20
Cada uno diga: «Gracias, Jesús, por...»|¡Gracias, Jesús!|A Jesús le encanta escucharnos.|corazon|40
Manden un beso al cielo y digan: «Te quiero, Jesús».|¡Mua!|Él también los quiere mucho.|bebe|10
Hagan un portal entre todos: María, José y los animales.|¡Qué lindo portal!|Momento perfecto para una foto.|establo|30`),
final: lista(`
¿Cuál es el regalo más grande de la Navidad?|Jesús@bebe|Un barco@barco|Una campana@campana|¡Jesús es para todos!|regalos|bebe
¿Quiénes forman la Sagrada Familia?|Jesús, María y José|Los tres Reyes|Los pastores|Los tres se querían mucho.|establo
¿Quién es nuestra mamá del cielo?|María@maria|La luna@luna|Una oveja@oveja|Le podemos rezar el Avemaría.|estrella|maria
¿Dónde quiere vivir Jesús hoy?|En nuestro corazón@corazon|En un barco@barco|En la luna@luna|¡Ábranle la puerta!|establo|corazon
¿Qué nos pide Jesús?|Que nos queramos|Que gritemos|Que nos enojemos|Querer es ayudar, compartir y perdonar.|bebe|corazon
¿Cuántos son en la Sagrada Familia?|Tres|Uno|Diez|Jesús, María y José.|estrella|establo
¿Qué decían los ángeles?|¡Gloria a Dios!|¡Gol!|¡Adiós!|Digámoslo juntos.|angel
¿Quién es un buen pastor y nos cuida siempre?|Jesús@bebe|El gallo@gallo|El pez@pez|Y nosotros somos sus ovejitas.|oveja|bebe`)},

m: { quien: lista(`
Es la mamá de Jesús. ¿Cómo se llama?|María|Ana|Marta|María le dijo que sí a Dios con todo su corazón.|maria
Nació en Belén y cambió la historia del mundo. ¿Quién es?|Jesús|Juan|Moisés|Contamos los años a partir de su nacimiento.|bebe
Apareció en el cielo y guio a los Magos. ¿Quién es?|La estrella de Belén|La luna|El sol|La siguieron hasta encontrar al Niño (Mateo 2).|estrella
Era carpintero y cuidó a Jesús y a María. ¿Quién es?|San José|San Pedro|Moisés|Un ángel le habló en sueños y él hizo caso (Mateo 1).|jose
Dormían al aire libre para cuidar sus rebaños. ¿Quiénes son?|Los pastores|Los pescadores|Los soldados|Recibieron la noticia de noche (Lucas 2).|pastor
Viajaron desde Oriente para adorar al Niño. ¿Quiénes son?|Los Reyes Magos|Los apóstoles|Los romanos|La Biblia los llama «magos», que quiere decir sabios.|rey
Le anunció a María que iba a ser la mamá de Jesús. ¿Cómo se llama?|El ángel Gabriel|El ángel Rafael|El ángel Miguel|Con su saludo empieza el Avemaría (Lucas 1).|angel
Cuenta la tradición que llevó a María hasta Belén. ¿Quién es?|El burro|El caballo|El camello|La Biblia no lo menciona, pero nunca falta en el portal.|burro
La tradición dice que cargó a los Magos por el desierto. ¿Quién es?|El camello|El elefante|El burro|La Biblia no dice en qué viajaron.|camello
Era pariente de María y también esperaba un bebé. ¿Quién es?|Isabel|Raquel|Sara|Fue la mamá de Juan el Bautista (Lucas 1).|isabel
Era el esposo de Isabel y se quedó sin voz por dudar. ¿Quién es?|Zacarías|Joaquín|Simeón|Volvió a hablar cuando nació su hijo Juan (Lucas 1).|angel|isabel
Saltó de alegría en el vientre de su mamá cuando llegó María. ¿Quién es?|Juan el Bautista|San Pedro|San Pablo|Su mamá era Isabel (Lucas 1).|isabel
Era un rey con miedo de perder su trono y quiso engañar a los Magos. ¿Quién es?|Herodes|David|Salomón|Los Magos volvieron a su tierra por otro camino (Mateo 2).|herodes
Era un anciano que tomó al Niño en brazos en el Templo. ¿Quién es?|Simeón|Noé|Abraham|Había esperado toda su vida ese momento (Lucas 2).|bebe
Era una viuda anciana que habló del Niño a todos en el Templo. ¿Quién es?|Ana|Rut|Ester|Era profetisa y rezaba día y noche (Lucas 2).|bebe`),
belen: lista(`
¿Dónde acostó María al Niño Jesús cuando nació?|En un pesebre|En una cama de oro|En un barco|Un pesebre es donde comen los animales (Lucas 2).|maria|bebe
¿Quiénes estaban con Jesús cuando nació?|María y José|Pedro y Pablo|Adán y Eva|Los tres forman la Sagrada Familia.|establo
¿Con qué envolvió María al Niño?|Con pañales|Con papel de regalo|Con hojas|Fue la señal para los pastores (Lucas 2).|maria|bebe
¿En qué pueblo nació Jesús?|Belén|Roma|Nazaret|Belén quiere decir «casa del pan».|burro|establo
¿En qué pueblo vivía María cuando la visitó el ángel?|Nazaret|Jerusalén|Jericó|Por eso a Jesús lo llamaban «el Nazareno».|maria|angel
¿Cuál era el oficio de San José?|Carpintero|Pescador|Panadero|Jesús aprendió a trabajar con él.|jose
¿Por qué María y José no durmieron en la posada?|No había lugar para ellos|Era muy fea|Se perdieron|Nosotros sí podemos hacerle lugar a Jesús (Lucas 2).|jose|establo
¿Por qué viajaron María y José a Belén?|Por un censo|Por vacaciones|Para ir al mercado|Había que anotarse en el pueblo de la familia (Lucas 2).|burro
¿Qué significa el nombre «Jesús»?|Dios salva|Dios canta|Dios camina|El ángel le dijo a José qué nombre ponerle (Mateo 1).|jose|bebe
¿Qué santo hizo un portal viviente en Greccio?|San Francisco de Asís|San Nicolás|San Antonio|Fue en Italia, en la Navidad de 1223.|bebe|francisco
¿A qué país huyó la Sagrada Familia?|A Egipto|A Grecia|A España|Un ángel le avisó a José en sueños (Mateo 2).|herodes|burro
¿De qué rey famoso era descendiente José?|De David|De Herodes|De Saúl|David también era de Belén.|jose
A Jesús lo llamamos «Emmanuel». ¿Qué significa?|Dios con nosotros|Rey de reyes|Príncipe de la paz|Lo anunció el profeta Isaías (Mateo 1).|angel|bebe
¿Qué profeta anunció que el Salvador nacería en Belén?|Miqueas|Jonás|Elías|Lo dijo cientos de años antes (Miqueas 5).|establo
¿Qué emperador ordenó el censo?|César Augusto|Nerón|Julio César|Lo cuenta San Lucas en el capítulo 2.|jose|burro`),
reyes: lista(`
¿Qué guio a los Reyes Magos?|Una estrella|Un avión|Un arcoíris|Se detuvo donde estaba el Niño (Mateo 2).|rey|estrella
¿Quién les avisó a los pastores que nació Jesús?|Un ángel|Un gallo|Un soldado|Les dijo: «No tengan miedo» (Lucas 2).|pastor|angel
¿Cuántos regalos distintos llevaron los Magos?|Tres|Uno|Siete|Por eso pensamos que los Magos eran tres.|rey|regalos
¿Qué animales cuidaban los pastores?|Ovejas|Leones|Pingüinos|Fueron los primeros en recibir la noticia (Lucas 2).|pastor|oveja
¿Qué sintieron los pastores al ver al ángel?|Miedo|Sueño|Hambre|Pero la noticia los llenó de alegría (Lucas 2).|pastor|angel
¿Qué hicieron los Magos al encontrar al Niño?|Lo adoraron|Le pidieron regalos|Se durmieron|Se arrodillaron ante Él (Mateo 2).|rey|bebe
¿Cuáles fueron los regalos de los Magos?|Oro, incienso y mirra|Oro, plata y miel|Pan, leche e incienso|Oro para un rey, incienso para Dios y mirra porque también es hombre.|camello|regalos
¿Qué señal les dio el ángel a los pastores?|Un niño en un pesebre|Un arcoíris en el Templo|Un burro en la posada|Una señal muy sencilla para un rey (Lucas 2).|angel|bebe
¿De dónde venían los Magos?|De Oriente|De Roma|De Egipto|Oriente es por donde sale el sol (Mateo 2).|camello|rey
¿Cómo se llaman los tres Reyes Magos?|Melchor, Gaspar y Baltasar|Pedro, Santiago y Juan|Marcos, Lucas y Mateo|La Biblia no dice sus nombres. Nos llegaron por la tradición.|camello|rey
¿A qué ciudad llegaron primero los Magos a preguntar?|A Jerusalén|A Roma|A Nazaret|Allí vivía el rey Herodes (Mateo 2).|camello|herodes
¿Cómo supieron los Magos que no debían volver con Herodes?|Por un sueño|Por una carta|Por un pastor|Volvieron a casa por otro camino (Mateo 2).|herodes|rey
«Gloria a Dios», dijeron los ángeles. ¿Cuándo lo repetimos en misa?|En el Gloria|En el Santo|En el Credo|En Adviento lo guardamos, y vuelve en Navidad.|oveja|angel
¿Qué hacía María con todo lo que pasaba?|Lo guardaba en su corazón|Lo escribía en un libro|Lo contaba en la plaza|Y lo meditaba en silencio (Lucas 2).|pastor|maria
¿Qué evangelista cuenta la visita de los Magos?|Mateo|Marcos|Juan|Está en el capítulo 2.|camello|rey`),
fiesta: lista(`
¿Qué día celebramos que nació Jesús?|El 25 de diciembre|El 1 de enero|El 31 de octubre|¡Es el cumpleaños de Jesús!|estrella|bebe
¿Cómo se llama la noche del 24 de diciembre?|Nochebuena|Noche de Reyes|Nochevieja|Muchas familias van a misa y cenan juntas.|estrella
¿Qué figura ponemos en el portal hasta Nochebuena?|El Niño Jesús|El burro|El pastor|Muchas familias dejan el pesebre vacío mientras esperan.|establo|bebe
¿Cuántas velas tiene esta corona de Adviento?|Cuatro|Dos|Diez|Encendemos una cada domingo.|corona
¿Qué tiempo vivimos justo antes de Navidad?|Adviento|Cuaresma|Pascua|Es un tiempo para esperar y preparar el corazón.|establo|corona
¿De qué color se viste el padre en la misa de Navidad?|De blanco|De negro|De verde|El blanco es color de fiesta. También puede usar dorado.|iglesia
¿Cómo se llama la misa de la medianoche de Navidad?|Misa de Gallo|Misa de la Oveja|Misa de Reyes|Cuentan que un gallo fue el primero en anunciar a Jesús.|iglesia|gallo
¿Qué recordamos en las posadas?|A María y José buscando dónde dormir|A los Magos cruzando el desierto|A los pastores contando ovejas|Se celebran del 16 al 24 de diciembre.|jose|establo
¿Qué santo obispo inspiró a Santa Claus?|San Nicolás|San José|San Pedro|Ayudaba en secreto a los pobres. Su fiesta es el 6 de diciembre.|regalos
El 6 de enero recordamos a los Magos. ¿Cómo se llama esa fiesta?|La Epifanía|La Pascua|Pentecostés|Jesús se muestra a todos los pueblos.|camello|rey
¿A quién celebra la Iglesia el 1 de enero?|A María, Madre de Dios|A San José|A los Reyes Magos|También es la Jornada Mundial de la Paz.|estrella|maria
¿A quiénes recordamos el 28 de diciembre?|A los Santos Inocentes|A los apóstoles|A los Reyes Magos|Son los niños de Belén que sufrieron por Herodes.|vela
En Adviento el padre usa morado. ¿Qué otro color puede usar el tercer domingo?|Rosado|Verde|Rojo|Es el domingo de la alegría, o Gaudete.|estrella|corona
¿Con qué fiesta termina el tiempo de Navidad?|Con el Bautismo del Señor|Con el Domingo de Ramos|Con Todos los Santos|Después empieza el Tiempo Ordinario.|arbol|iglesia
¿Qué santo, el primer mártir, celebramos el 26 de diciembre?|San Esteban|San Lorenzo|San Jorge|Su historia está en los Hechos de los Apóstoles.|vela`),
retos: lista(`
Hagan el sonido de una oveja, un burro y una vaca.|¡Beee, iii-aaa, muuu!|¡El portal ya tiene música!|oveja|20
Digan cinco animales que podrían estar en un portal.|¡Cuántos animales!|¿Se acordaron del camello?|vaca|20
Inventen un saludo navideño con las manos.|¡Qué buen saludo!|Úsenlo el resto del juego.|estrella|25
Formen un portal viviente y quédense quietos.|¡Qué lindo portal!|Momento perfecto para una foto.|establo|10
Vayan hasta la pared y vuelvan caminando como camellos.|¡Llegaron a Belén!|A los Magos les tomó mucho más tiempo.|camello|25
Formen una estrella con sus cuerpos.|¡Cómo brilla!|La luz de Belén sigue guiando.|estrella|20
Canten juntos un pedacito de un villancico.|¡Qué coro de ángeles!|Los villancicos son una forma de rezar cantando.|angel|45
Tarareen un villancico sin decir la letra. Otro equipo adivina.|¿Lo adivinaron?|Si nadie adivina, cántenlo con letra.|campana|30
Digan tres cosas que le llevarían a Jesús en el pesebre.|¡Qué buenos regalos!|El mejor regalo es nuestro cariño.|regalos|30
Mímica: uno actúa a un personaje de la Navidad y su equipo adivina.|¿Lo adivinaron?|Ideas: un rey en camello, un pastor dormido, un ángel volando.|camello|45
Uno dibuja en el aire algo del portal y su equipo adivina.|¿Qué era?|¡No vale hablar!|establo|40
Actúen sin hablar: los pastores reciben la noticia.|¡Qué actores!|Primero miedo, luego alegría.|pastor|40
Cuenten la historia de la Navidad: cada uno dice una frase.|¡Qué buenos narradores!|¿Salieron el ángel, el pesebre, los pastores y los Magos?|bebe|60
Recen juntos un Avemaría por alguien que lo necesite.|Amén|María lleva nuestras oraciones a Jesús.|maria|45
Cada uno dice algo bueno de un compañero.|¡Qué bonito!|Las palabras buenas también son regalos.|corazon|60`),
final: lista(`
¿Qué gran noticia les dio el ángel a los pastores?|Que nació el Salvador|Que venía la lluvia|Que llegaba el rey Herodes|Y ellos fueron corriendo a Belén (Lucas 2).|pastor|bebe
¿Cuál es el regalo más grande de la Navidad?|Jesús|La cena|Las vacaciones|Dios nos ama tanto que nos regaló a su Hijo.|regalos|bebe
¿Qué le respondió María al ángel?|Que se cumpliera su palabra|Que volviera otro día|Que le preguntara a José|Por ese sí nació Jesús (Lucas 1).|angel|maria
¿Por qué Dios se hizo niño?|Porque nos ama|Porque estaba aburrido|Porque quería regalos|Vino para salvarnos y estar cerca de nosotros.|estrella|bebe
¿Quiénes llegaron primero a ver a Jesús?|Los pastores|Los Magos|Los apóstoles|Los Magos llegaron después.|establo|pastor
¿Qué evangelista cuenta la visita de los pastores?|Lucas|Marcos|Juan|Está en el capítulo 2.|oveja|pastor
¿Cómo llamamos a Jesús, María y José juntos?|La Sagrada Familia|La Santísima Trinidad|Los tres pastorcitos|Su fiesta es en los días de Navidad.|estrella|establo
¿Qué prometieron los ángeles a los hombres en la tierra?|Paz|Oro|Fama|«Gloria a Dios y paz en la tierra» (Lucas 2).|angel`)},

e: { quien: lista(`
Sacerdote del Templo que quedó mudo por dudar del ángel. ¿Quién es?|Zacarías|Joaquín|Nicodemo|Recuperó la voz al escribir «Juan es su nombre» (Lucas 1).|angel|isabel
Esperaba ver al Mesías antes de morir y lo tuvo en brazos. ¿Quién es?|Simeón|Gamaliel|Natán|Su cántico se reza cada noche en Completas (Lucas 2).|vela|bebe
Rey de Judea que mandó matar a los niños de Belén. ¿Quién es?|Herodes el Grande|Herodes Antipas|Poncio Pilato|Antipas, su hijo, aparece en la Pasión.|herodes
Profetisa, hija de Fanuel, que servía en el Templo. ¿Quién es?|Ana|Débora|Hulda|Habló del Niño a todos los que esperaban la redención (Lucas 2).|vela|bebe
Emperador romano cuando nació Jesús. ¿Quién es?|César Augusto|Tiberio|Nerón|Tiberio gobernaba cuando Jesús empezó a predicar.|burro
Reinaba en Judea cuando José volvió de Egipto. ¿Quién es?|Arquelao|Agripa|Antipas|Por temor a él, la familia se fue a Nazaret (Mateo 2).|jose
Gobernador de Siria que Lucas menciona al hablar del censo. ¿Quién es?|Quirino|Félix|Pilato|Aparece en Lucas 2,2.|burro
Profeta que habló de la virgen que daría a luz al Emmanuel. ¿Quién es?|Isaías|Jeremías|Ezequiel|Mateo cita Isaías 7,14.|angel|maria
Profeta que señaló a «Belén Efratá». ¿Quién es?|Miqueas|Amós|Oseas|Los escribas lo citaron ante Herodes (Miqueas 5).|establo
Monje que calculó los años desde el nacimiento de Cristo. ¿Quién es?|Dionisio el Exiguo|San Benito|San Bernardo|Se equivocó por poco: Jesús nació unos años antes de lo que él calculó.|estrella|bebe
Tradujo la Biblia al latín y vivió en Belén. ¿Quién es?|San Jerónimo|San Agustín|San Ambrosio|Su traducción se conoce como la Vulgata.|establo
Madre de Constantino, ligada a la primera basílica de Belén. ¿Quién es?|Santa Elena|Santa Mónica|Santa Lucía|La basílica se construyó en el siglo IV.|iglesia
Papa que escribió el libro «La infancia de Jesús». ¿Quién es?|Benedicto XVI|San Juan Pablo II|San Pablo VI|Se publicó en 2012.|bebe
Extranjera de Moab que está en la genealogía de Jesús. ¿Quién es?|Rut|Ester|Judit|Fue bisabuela del rey David (Mateo 1).|establo
Obispo de Alejandría que escribió «La encarnación del Verbo». ¿Quién es?|San Atanasio|San Patricio|San Benito|Defendió que Jesús es verdadero Dios.|iglesia|bebe`),
belen: lista(`
¿Qué dos evangelios narran el nacimiento de Jesús?|Mateo y Lucas|Marcos y Juan|Marcos y Lucas|Marcos empieza con Juan el Bautista ya adulto.|establo
¿Qué significa en hebreo «Belén»?|Casa del pan|Monte de paz|Puerta del cielo|Allí nació quien dijo «Yo soy el pan de vida».|establo
¿A qué país huyó la Sagrada Familia?|Egipto|Siria|Persia|Mateo lo une a la profecía: «De Egipto llamé a mi hijo».|herodes|burro
¿A qué casa o linaje pertenecía José?|A la de David|A la de Leví|A la de Benjamín|Por eso debía censarse en Belén (Lucas 2).|jose
¿Qué basílica se levanta sobre la gruta de Belén?|La de la Natividad|La del Santo Sepulcro|La de la Anunciación|Es una de las iglesias en uso más antiguas del mundo.|establo|iglesia
¿Qué significa «Mesías»?|Ungido|Maestro|Enviado|En griego se dice «Cristo».|estrella|bebe
¿Con qué frase resume San Juan la Navidad?|El Verbo se hizo carne|Dios es amor|Yo soy el camino|Está en Juan 1,14.|estrella|bebe
¿Qué cántico dijo María al visitar a Isabel?|El Magníficat|El Benedictus|El Te Deum|Se reza cada tarde en Vísperas (Lucas 1).|isabel|maria
¿Qué cántico dijo Zacarías cuando nació Juan?|El Benedictus|El Magníficat|El Nunc dimittis|Se reza cada mañana en Laudes (Lucas 1).|isabel
¿Qué concilio proclamó a María Madre de Dios?|Éfeso|Nicea|Trento|Fue en el año 431.|iglesia|maria
¿Cómo se llama el misterio del Hijo de Dios hecho hombre?|Encarnación|Asunción|Transfiguración|Lo celebramos en la Anunciación y en Navidad.|angel|bebe
¿Qué significa el título griego «Theotokos»?|Madre de Dios|Llena de gracia|Reina de la paz|Literalmente, «la que da a luz a Dios».|maria
¿Qué enseña la Iglesia sobre Jesús?|Dos naturalezas, una persona|Una naturaleza, dos personas|Dos naturalezas, dos personas|Es verdadero Dios y verdadero hombre (Calcedonia, 451).|bebe
¿Cómo ordena Mateo la genealogía de Jesús?|Tres grupos de catorce|Dos grupos de doce|Cuatro grupos de diez|De Abraham a David, al exilio y a Cristo (Mateo 1).|estrella|bebe
¿Qué concilio afirmó que el Hijo es de la misma naturaleza que el Padre?|Nicea|Éfeso|Trento|Fue en 325, y lo decimos en el Credo.|iglesia`),
reyes: lista(`
Según la Biblia, ¿cuántos eran los Magos?|No lo dice|Tres|Doce|Decimos tres por los tres regalos (Mateo 2).|camello|rey
¿Qué suele simbolizar la mirra?|Su humanidad y su muerte|Su poder de rey|Su infancia|Se usaba para preparar a los difuntos.|regalos
¿Qué evangelista narra la visita de los pastores?|Lucas|Mateo|Marcos|Mateo, en cambio, narra la de los Magos.|pastor
¿Qué fue lo primero que dijo el ángel a los pastores?|No teman|Guarden silencio|Traigan regalos|La misma idea aparece en el anuncio a María (Lucas 2).|pastor|angel
¿En qué catedral se veneran las reliquias de los Reyes Magos?|Colonia|Santiago de Compostela|Notre Dame de París|Están allí desde el siglo XII.|iglesia|rey
¿Qué suele simbolizar el incienso?|Su divinidad|Su pobreza|Su oficio|Se ofrece solo a Dios. El oro simboliza su realeza.|regalos
¿Quién anunció «una estrella que sale de Jacob»?|Balaam|Jonás|Job|Está en Números 24,17.|estrella
¿Qué significa «Epifanía»?|Manifestación|Nacimiento|Esperanza|Viene del griego.|camello|estrella
¿Qué les pidió Herodes a los Magos?|Que le avisaran dónde estaba el Niño|Que le entregaran el oro|Que vivieran en su palacio|Decía que quería adorarlo, pero mentía (Mateo 2).|herodes
¿A quiénes consultó Herodes sobre el Mesías?|A sacerdotes y escribas|A generales romanos|A los pastores|Le respondieron que nacería en Belén (Mateo 2).|herodes
Según Mateo, ¿dónde encontraron los Magos al Niño?|En una casa|En una cueva|En el Templo|Mateo 2,11 dice que entraron en la casa.|camello|bebe
¿Qué oración de la misa empieza con las palabras de los ángeles?|El Gloria|El Sanctus|El Padrenuestro|Es un himno de los primeros siglos.|pastor|angel
¿A quiénes representan los Magos en la tradición cristiana?|A los pueblos no judíos|A las doce tribus|A los apóstoles|La salvación es para todos.|rey
¿Qué salmo habla de reyes que traen regalos?|El 72|El 23|El 51|Nombra a los reyes de Tarsis, Sabá y Seba.|regalos|rey
¿Qué escritor del siglo III ya hablaba de tres Magos?|Orígenes|San Francisco|Santo Tomás de Aquino|Fue maestro en Alejandría.|rey`),
fiesta: lista(`
¿Qué comienza con el primer domingo de Adviento?|El año litúrgico|La Cuaresma|El tiempo pascual|Por eso cambia el ciclo de lecturas.|corona
¿Cómo se llama el tercer domingo de Adviento?|Gaudete|Laetare|De Ramos|Gaudete significa «alégrense».|corona
¿Cuántos días dura la octava de Navidad?|Ocho|Cuatro|Doce|Va del 25 de diciembre al 1 de enero.|estrella|bebe
¿Qué solemnidad se celebra el 1 de enero?|Santa María, Madre de Dios|San José|Cristo Rey|También es la Jornada Mundial de la Paz.|maria
¿Qué mártir se celebra el 26 de diciembre?|San Esteban|San Lorenzo|San Sebastián|Fue el primer mártir (Hechos 7).|vela
¿Qué apóstol se celebra el 27 de diciembre?|San Juan|San Pedro|San Andrés|Su evangelio se lee en la misa del día de Navidad.|vela
¿Cuándo suele celebrarse la Sagrada Familia?|El domingo entre Navidad y Año Nuevo|El primer domingo de Adviento|El domingo después de Pascua|Si no hay domingo en medio, es el 30 de diciembre.|establo
¿Qué significa la palabra «Adviento»?|Venida|Silencio|Luz|Viene del latín «adventus».|corona
¿Qué se celebra el 25 de marzo, nueve meses antes?|La Anunciación|La Visitación|La Candelaria|El ángel Gabriel visita a María.|angel|maria
¿En qué idioma se escribió «Noche de paz»?|En alemán|En inglés|En latín|Se estrenó en Oberndorf, Austria, en 1818.|luna|iglesia
¿Qué fiesta se celebra el 2 de febrero?|La Presentación del Señor|La Anunciación|La Epifanía|Cuarenta días después de Navidad. También se llama Candelaria.|vela
¿Cómo se llaman las antífonas del 17 al 23 de diciembre?|Antífonas de la O|Antífonas del Alba|Antífonas de la Paz|Todas empiezan con «Oh»: Oh Sabiduría, Oh Emmanuel...|corona
¿Cuántas misas distintas tiene la Navidad?|Cuatro|Una|Dos|Vigilia, medianoche, aurora y día.|iglesia
¿Qué hacemos en Navidad al decir «se encarnó» en el Credo?|Nos arrodillamos|Nos sentamos|Nos damos la paz|Los demás domingos solo nos inclinamos.|iglesia|bebe
¿Qué anuncio solemne puede cantarse antes de la Misa de Gallo?|La Calenda|El Pregón pascual|El Ángelus|Sitúa el nacimiento de Jesús en la historia.|iglesia|campana`),
retos: lista(`
Nombren seis personajes del relato de la Navidad, sin repetir.|¡Memoria de escriba!|Simeón y Ana también cuentan.|establo|20
Digan cuatro villancicos distintos.|¡Buen repertorio!|¿Alguno en otro idioma?|campana|20
Digan los tres regalos y qué simboliza cada uno.|Rey, Dios y hombre|Oro: rey. Incienso: Dios. Mirra: su humanidad y su muerte.|regalos|25
Cuenten la Navidad como noticia de última hora.|¡Al aire!|Los pastores fueron los primeros reporteros.|pastor|30
Expliquen el Adviento como a un niño de cinco años.|¡Clarísimo!|Si se entiende fácil, es que lo saben bien.|corona|30
Inventen el mensaje que un pastor mandaría a su grupo esa noche.|¡Enviado!|Máximo veinte palabras.|oveja|30
Mímica: representen la Anunciación sin hablar.|¡Qué escena!|Han pintado esta escena miles de artistas.|angel|40
Canten un pedacito de un villancico en otro idioma.|¡Bravo!|La Navidad se canta en todo el mundo.|campana|40
Recreen el portal como si fuera un cuadro famoso, sin moverse.|¡Obra maestra!|Tómenles una foto.|establo|15
Improvisen: ¿qué diría hoy el dueño de la posada?|¡Se abre la puerta!|¿A quién le falta hoy un lugar?|jose|45
Entrevisten a un Rey Mago recién llegado de Oriente.|¡Exclusiva!|Una persona pregunta y otra responde.|rey|45
Inventen un rap de cuatro versos sobre la Navidad.|¡Qué flow!|Tiene que aparecer Belén.|estrella|60
Propongan un gesto concreto para ayudar a alguien esta semana.|¡A cumplirlo!|Digan quién lo hace y cuándo.|corazon|45
Recen juntos un misterio gozoso: el nacimiento de Jesús.|Amén|Pueden rezar un Padrenuestro y un Avemaría.|maria|60
Cuenten la Navidad por turnos: cada uno dice una sola palabra.|¡Qué coordinación!|Si se traban, empiezan otra vez.|bebe|60`),
final: lista(`
¿Qué día se celebra la Inmaculada Concepción?|El 8 de diciembre|El 25 de marzo|El 15 de agosto|Celebra que María fue concebida sin pecado.|maria
¿Cuántos días después de nacer recibió Jesús su nombre?|Ocho|Tres|Cuarenta|En la circuncisión (Lucas 2,21).|bebe
¿Qué ofrenda llevaron María y José al Templo?|Dos aves|Un cordero|Oro e incienso|Tórtolas o pichones: la ofrenda de los pobres (Lucas 2,24).|jose|maria
¿Qué edad tenía Jesús cuando lo hallaron en el Templo?|Doce años|Siete años|Veinte años|Es el quinto misterio gozoso (Lucas 2).|iglesia
¿En qué año hizo San Francisco el portal de Greccio?|1223|1054|1492|Murió tres años después.|establo|francisco
¿En qué río fue bautizado Jesús?|En el Jordán|En el Nilo|En el Tigris|Con esa fiesta termina el tiempo de Navidad.|pez
¿Qué día celebra la Navidad la Iglesia ortodoxa rusa?|El 7 de enero|El 6 de enero|El 1 de enero|Es su 25 de diciembre, según el calendario juliano.|iglesia
Según Mateo, ¿cómo se llamaba el padre de José?|Jacob|David|Zacarías|Lucas, en su genealogía, nombra a Helí.|jose`)}
};
