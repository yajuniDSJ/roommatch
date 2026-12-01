ROOMMATCH — PROTOTIPO WEB RESPONSIVE / PWA

PUBLICACIÓN EN HOSTING
1. Descomprime el archivo ZIP.
2. Sube el CONTENIDO de la carpeta roommatch_site a public_html de tu hosting.
3. Abre tu dominio con HTTPS. No necesitas base de datos ni servidor Node.
4. En celulares compatibles, puedes instalarla desde el navegador como app.

PANTALLAS INCLUIDAS
- Login/registro y acceso demo
- Perfil estudiantil en 4 pasos, con verificación simulada
- Inicio/dashboard
- Matching con porcentajes ilustrativos
- Búsqueda y filtros
- Conversaciones y envío local de mensajes
- Calificaciones de demostración
- Mi cuenta, privacidad y centro de seguridad

IMPORTANTE
Esta es una demostración front-end. Las credenciales, mensajes, estado de verificación y perfil se guardan solamente en el navegador mediante localStorage; NO se autentican usuarios reales ni se envían datos a un servidor. Evita ingresar contraseñas verdaderas o información sensible.
Los perfiles y porcentajes son ficticios. La verificación es una simulación. Para lanzar una plataforma real, se necesita backend, base de datos, autenticación segura, verificador externo con contrato y consentimiento, chat en tiempo real, moderación y protección de datos personales.

MARCA
Se conservaron los colores y tipografías descritos en el manual de identidad aportado. El logotipo se extrajo visualmente del propio manual PDF, sin sustituir su tipografía.

VERSION 2 (NOV 2026): Nueva interfaz móvil, retratos fotorrealistas ficticios generados para la demostración, tarjetas fotográficas, portada visual y paleta vibrante. Las fotografías están incluidas en assets para funcionar sin enlaces externos.


VERSIÓN 4 (NOV 2026): controles flotantes superiores de solo iconos; presentación de portada y home con transiciones fotográficas; registro con fotografía obligatoria y cambio de foto en Mi cuenta; cuentas separadas por correo y contraseña, que pueden volver a iniciar sesión desde el MISMO navegador/perfil. Las claves se derivan mediante PBKDF2 en el navegador, pero este es un prototipo: no es autenticación segura para producción. El almacenamiento local puede borrarse si el usuario limpia datos del sitio, usa modo incógnito u otro dispositivo. Para cuentas reales compartidas entre dispositivos y fotos persistentes es imprescindible integrar backend, base de datos, almacenamiento seguro y autenticación de servidor.

NOVEDADES V5: Portada y banner rotan fotografías cada 3 segundos, con transición suave. Chat simula respuestas automáticas de cada roomie después de aproximadamente 1,3 segundos y conserva el historial en el mismo navegador. No es un chat multiusuario real.


ROOMMATCH V11 - CAMBIOS
Portada premium con mensajes de marca actualizados y transicion automatica de fotos cada 3 segundos.
Nueva jerarquia visual del login, botones de acceso y tarjetas; interfaz mobile-first tipo app iPhone.
Sede unica: UPC Monterrico. Se conserva matching demo, chat, galerias y vista ampliada.
En iPhone, el boton de pantalla completa usa un modo visual inmersivo; Safari no permite ocultar siempre sus barras nativas. Para modo independiente, abrir desde Agregar a pantalla de inicio.
Cuentas de prueba almacenadas localmente en el navegador: no usar con datos reales ni contrasenas personales.
Actualizar todos los archivos en GitHub Pages y verificar la vista previa de WhatsApp tras la publicacion.
