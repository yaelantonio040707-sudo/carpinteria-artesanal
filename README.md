# Carpintería Artesanal

Página web de presentación para un negocio de carpintería: servicios, galería de trabajos, información del taller y formulario de cotización.

## Archivos
- `index.html`: Inicio (portada, por qué elegirnos, trabajos destacados)
- `servicios.html`: Servicios y proceso de trabajo
- `trabajos.html`: Galería con filtros
- `nosotros.html`: Historia, cifras y valores
- `contacto.html` + `contacto.js`: Cotización por pasos que se envía al WhatsApp del dueño con folio de referencia
- `aviso-de-privacidad.html`: Plantilla de aviso de privacidad (completar los datos entre [corchetes])
- `config.js`: **datos del negocio** (WhatsApp, teléfono, correo, dirección, horario, datos bancarios). Cámbialos aquí
- `styles.css`: estilos compartidos (colores tipo madera, diseño adaptable a celular)
- `script.js`: menú móvil, filtros de galería, contadores y validación del formulario

## Cómo verla
Abre `index.html` en el navegador, o usa la extensión **Live Server** de VS Code.

## Personalizar
- Cambia el nombre, dirección, teléfono y correo en `index.html`.
- Agrega fotos en una carpeta `img/` y reemplaza las clases `wood-1` … `wood-6` en `styles.css` por `background-image: url('img/tu-foto.jpg')`.
- Para que el formulario envíe correos de verdad, conéctalo a un servicio como Formspree.
