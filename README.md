# Modelo 3D interactivo: partes de un computador

Página web que muestra un modelo 3D de un computador de escritorio. Al tocar o pasar el cursor sobre cada punto blanco aparece el nombre de la parte correspondiente. El visor permite girar, acercar y alejar el modelo, y en dispositivos compatibles se puede ver en el espacio real con realidad aumentada.

## Contenido del proyecto

- `index.html`: estructura de la página, visor 3D y puntos con sus etiquetas.
- `style.css`: estilos de los puntos y de las etiquetas.
- `computer.glb`: modelo 3D del computador en formato GLB.
- `poster.webp`: poster en formato webp de las partes básicas de un computador.

Falta el archivo `poster.webp`, que el visor usa como imagen de carga. Si no se añade, la página funciona igual, pero no se mostrará esa imagen mientras carga el modelo.

## Requisitos

Se necesita un navegador actual y conexión a internet, porque el visor `model-viewer` 3.5.0 se carga desde el CDN de Google.

## ¿Cómo ejecutarlo?

No conviene abrir `index.html` con doble clic. Los navegadores suelen bloquear la carga de `computer.glb` cuando la página se abre desde el disco. Lo recomendable es levantar un servidor local desde la carpeta del proyecto:

```bash
python -m http.server 8000
```

Después, abrir `http://localhost:8000` en el navegador.

## Partes señaladas

| Número | Parte |
|---|---|
| 1 | Pantalla del monitor (Pantalla LCD) |
| 2 | Marco del monitor |
| 3 | Gabinete |
| 4 | Torre (CPU externa) |
| 5 | Teclado |
| 6 | Ratón (mouse) |
| 7 | Cables de conexión |
| 8 | Alfombrilla |
| 9 | Bahías/ranuras frontales |
| 10 | Puertos frontales (USB) |
| 11 | Rejilla de ventilación |
| 12 | Botón de encendido |
| 13 | Botón de reinicio  |
| 14 | Escritorio/mesa de trabajo |
| 15 | Soporte/base del monitor |

## Modificar los puntos

Cada punto es un `<button class="Hotspot">` dentro de `<model-viewer>`, con tres atributos:

- `data-position`: posición del punto sobre el modelo, en metros (x, y, z).
- `data-normal`: dirección hacia la que mira el punto, para que se oculte cuando queda detrás de una pieza.
- `<div class="HotspotAnnotation">`: el texto de la etiqueta.

Para añadir una parte nueva, se copia uno de los botones, se cambia el atributo `slot` a un nombre que no esté repetido (por ejemplo `hotspot-19`) y se ajustan los valores de posición y normal. Estos valores se pueden obtener desde el editor de `model-viewer` al seleccionar un punto en el modelo.

## Notas

- Los estilos de `body` y `model-viewer` están tanto en el bloque `<style>` de `index.html` como en `style.css`. Se pueden unificar en `style.css`.
- El botón de realidad aumentada muestra el texto en inglés ("View in your space"). Se puede traducir cambiando el contenido del botón con `id="ar-button"`.
- El `<head>` debe tener `<meta charset="UTF-8">` como primera línea para que las tildes se vean bien.

## Autor

César Luis Camba Martínez
