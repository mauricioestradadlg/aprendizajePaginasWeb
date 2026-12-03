

**El protocolo HTTP define el formato de los mensajes**

**que se envian entre el cliente y el servidor**





**Protocolo:** conjunto de reglas que permiten transmitir

informacion entre dispositivos de una red



**HTTP:** Hypertext Transfer Protocol





**Solicitud HTTP:** Lo que el cliente le pide al servidor



\- incluye: Metodos HTTP, path, version http, header, body



Headers: proveen informacion adicional de la solicitud



Body: Contiene los datos que debe ser enviada al servidor (ejemplo: formato JSON) solamente se incluyen en los metodos

POST y PUT que son para enviar datos al backend





**Metodo HTTP:** Es la intencion de la solicitud (leer, actualizar,

escribir o borrar datos)



GET -> Leer datos

POST -> Escribir datos

PUT -> Actualizar datos

DELETE -> Borrar datos





**Respuesta HTTP:** Es lo que el servidor manda al cliente a partir

de la solicitud que pidio



\- incluye: Codigo de estado, texto de estado, version http, headers





Headers: proveen informacion adicional de la respuesta



Body: Contiene los datos que debe ser enviada al cliente 



(ejemplo: formato JSON) solamente se incluyen en los metodos

POST y PUT que son para enviar datos al backend





**Codigos de estado:**





100-199: Respuestas informativas

200-299: Respuestas satisfactorias

300-399: Redirecciones

400-499: Errores de los clientes

500-599: Errores de los servidores





\- Con Node JS se puede especificar el codigo de estado

de la respuesta HTTP en el servidor



\- Ejemplos mas comunes de los codigos de estado:



200 -> OK (La respuesta fue exitosa)

400 -> BAD REQUEST (El servidor no pudo recibir la solicitud)

404 -> NOT FOUND (El servidor no encontro lo que solicitaba el cliente)

500 -> INTERNAL SERVER ERROR (Falla del servidor mismo)





**Modulo http:** Este modulo permite al servidor transmitir datos

con el protocolo HTTPn



**Puerto:** Es una ubicacion virtual del sistema operativo para acceder a una aplicacion 





