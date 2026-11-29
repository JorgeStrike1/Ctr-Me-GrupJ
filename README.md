# Ctrl+Me — Plataforma de Identidad Digital

Aplicación web educativa y de autoevaluación para comprender, diagnosticar y proteger la huella e identidad digital en lectura fácil y accesible (**WCAG 2.2 AA / AAA**).

## Equipo del proyecto

- **Jorge Briones García**
- **José Gabriel Cañizares Valderas**
- **Iván Coello Rivera**
- **José Manuel Fernández Moreno**

---

## Características principales

- **Guía Digital:** Cuatro módulos en formato videopíldora con subtítulos sincronizados (`aria-live="polite"`), transcripción completa y lectura por voz (`SpeechSynthesis`).
- **Información y Riesgos:** Explicación en lectura fácil de riesgos digitales (personales, sociales y de hábitos) con glosario interactivo integrado.
- **Diagnóstico de hábitos:** Cuestionario paso a paso sin respuestas preseleccionadas y con validación accesible antes de avanzar, más lista de mejoras interactiva con puntuación reactiva.
- **Escáner de datos (Zero-Knowledge 100 % local):** Análisis educativo en el navegador sobre exposición potencial de indicadores (nombre, correos electrónicos, alias y dominio) con aviso explícito de procesamiento local sin envío a servidores externos.
- **Historial y seguimiento:** Persistencia local por usuario en `localStorage`, evolución de puntuación y borrado con confirmación en dos pasos para prevenir errores.
- **Accesibilidad avanzada (WCAG 2.2 AAA):** Escalado de texto (`100 %`, `115 %`, `130 %`), Modo Claro y Modo Oscuro de alto contraste, modo Alto Contraste AAA, reducción de movimiento, lectura en voz alta y atajos de teclado globales.
- **Multilingüe:** Traducción completa en **Español (ES)**, **English (EN)**, **Català (CA)** y **Euskera (EU)**.

---

## Puesta en marcha y despliegue

### Requisitos previos

- Node.js 18+ y npm

### Comandos disponibles

```bash
npm install      # Instalar dependencias
npm run dev      # Arrancar servidor de desarrollo en http://localhost:3000
npm run lint     # Comprobar tipos con TypeScript (tsc --noEmit)
npm run build    # Generar paquete estático de producción en dist/
npm run preview  # Previsualizar el build de producción
```

### Despliegue en Vercel

El proyecto es una SPA estática construida con **React + TypeScript + Vite + Tailwind CSS v4** que no requiere backend ni variables de entorno obligatorias:

- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

---

## Normativa de Generación con IA y Uso Responsable

El desarrollo de **Ctrl+Me** ha contado con el apoyo de herramientas de Inteligencia Artificial Generativa como asistente de diseño, maquetación y programación, bajo supervisión humana continua del equipo de autores y siguiendo estos principios de uso responsable:

1. **Supervisión humana y autoría:** Todas las decisiones de diseño, arquitectura, contenido educativo, criterios de puntuación, validaciones y revisiones de accesibilidad han sido definidas, verificadas y aprobadas por el equipo del proyecto. La IA se ha empleado como herramienta de apoyo y no como sustituto del criterio técnico ni pedagógico.
2. **Transparencia y trazabilidad:** Se documenta de forma abierta el origen del primer prototipo (generado a partir del diseño propio en Figma v2) y el registro cronológico de los prompts utilizados durante las iteraciones de desarrollo.
3. **Privacidad por diseño y Zero-Knowledge:** La aplicación **no integra llamadas a modelos de IA en tiempo de ejecución ni envía datos personales a servidores externos**. Todo el procesamiento de los tests, historial y preferencias se ejecuta localmente en el navegador del usuario (`localStorage`).
4. **Veracidad y prevención de sesgos:**
   - Se eliminaron datos de ejemplo precargados y respuestas preseleccionadas por defecto para evitar sesgos en los cuestionarios.
   - El **Escáner de datos** muestra de forma explícita un aviso de transparencia indicando que se trata de una evaluación educativa local y que no consulta bases de datos de filtraciones reales en vivo.
   - Los enlaces de ayuda externa apuntan exclusivamente a recursos oficiales verificados (INCIBE, AEPD, Google Safety Center y Meta Privacy Center).
5. **Accesibilidad e inclusión:** Se ha priorizado el cumplimiento de las pautas **WCAG 2.2 AA / AAA** (contraste de color, escalado de tipografía hasta el 130 %, navegación por teclado, lectura fácil, subtítulos en vivo y etiquetas ARIA) para garantizar el acceso universal sin barreras.
6. **Seguridad y ausencia de credenciales expuestas:** No existen claves de API, secretos ni datos sensibles almacenados en el código fuente público.

---

## Historial y Registro de Prompts Utilizados en el Desarrollo

### Origen del primer prototipo HTML (Figma v2 + Gemini)

El punto de partida del proyecto nació de un diseño previo elaborado por el equipo en **Figma (prototipo v2)**. A partir de dicho prototipo v2 de Figma, **el primer archivo HTML inicial fue creado consultando a Gemini** y adjuntándole el prototipo para obtener una primera base navegable en HTML.

### Prompts utilizados durante el desarrollo iterativo de la web

A continuación se recogen cronológicamente las indicaciones y prompts aplicados sobre el proyecto hasta su versión actual:

1. **Adaptación inicial a página estática ejecutable sin TypeScript:**
   > *"pero no lo hagas en ts, para que pueda ejecutarlo con python, pagina estatica"*
2. **Consulta de arranque local:**
   > *"Como arranco esto, no modifiques porfi"*
3. **Mejoras de interfaz, usabilidad, reactividad y validación (Frontend Senior / UI/UX):**
   > *"Actúa como un desarrollador Frontend Senior y diseñador UI/UX. Necesito aplicar una serie de mejoras de interfaz, usabilidad y reactividad sobre la aplicación actual, manteniendo el código limpio y funcional. Implementa los siguientes 4 cambios específicos:*
   > *1. Escalado de tipografía y responsividad de texto (`rem`, `em` o `clamp()`).*
   > *2. Sistema de feedback visual para errores (validación inmediata con borde rojo, icono de alerta y mensajes descriptivos o toast).*
   > *3. Control de desbordamiento en nombres de usuario largos (`max-width`, `overflow: hidden`, `text-overflow: ellipsis`, `white-space: nowrap`).*
   > *4. Sincronización dinámica de indicadores de estado en los tests al marcar/tachar mejoras realizadas."*
4. **Consultas sobre publicación pública y seguridad del repositorio:**
   > *"no modifiques nada, solo dime como podria pasar esto a una web real, es decir a convertirla enuan url que se la puede pasar a cualquiere y la use, ¿por ejmeplo con github?"*
   >
   > *"no hay nada compremetido en los archivos para subirlo publico a github no?"*
5. **Reporte de incidencias de escalado y vista móvil:**
   > *"El html sigue teniendo problemas à la hora de hacer el rescatado cuando pones el texto más grande y en móvil no funciona bien y hace cosas raras."*
6. **Auditoría WCAG 2.2 AAA y eliminación de sesgos en cuestionarios (6 mejoras concretas):**
   > *"Actúa como desarrollador Senior Frontend experto en React, TypeScript, Tailwind CSS y Accesibilidad Web WCAG 2.2 AAA. Mantén intacta toda la estructura, lógica de puntuación, diseño responsivo (móvil y escritorio), traducciones (ES, EN, CA, EU), Centro de Accesibilidad AAA e historial de mi aplicación 'Ctrl+Me', y aplica exclusivamente estas 6 mejoras concretas para cumplir al 100 % la rúbrica de evaluación y evitar sesgos en los cuestionarios:*
   > *1. Eliminar relleno automático de ejemplo en los tests.*
   > *2. Cero respuestas preseleccionadas en los cuestionarios y validación accesible (`aria-live="assertive"`).*
   > *3. Prevención de errores en acciones destructivas del historial (confirmación en dos pasos).*
   > *4. Aviso de transparencia Zero-Knowledge en el escáner local.*
   > *5. Subtítulos sincronizados en tiempo real (`aria-live="polite"`) en guía y narración.*
   > *6. Enlaces oficiales verificados (INCIBE, AEPD, Google, Meta) y corrección de etiquetas/encabezados."*
7. **Corrección de diseño responsivo y accesibilidad en la barra de navegación superior:**
   > *"Corrige los siguientes problemas de diseño responsivo, maquetación CSS y accesibilidad (WCAG) en la barra de navegación superior (header / navbar):*
   > *- Eliminar solapamiento entre el logo ('Ctrl+Me') y el enlace 'Inicio' usando flujo normal de Flexbox con `flex-shrink: 0` y `gap`.*
   > *- Evitar desbordamiento horizontal al hacer zoom hasta el 200 % o aumentar el tamaño de fuente.*
   > *- Optimizar la pastilla de usuario (nick) con truncado e integrar 'Cerrar sesión' dentro de un menú desplegable accesible con `aria-expanded`."*
8. **Sistema completo y sincronizado de Modo Claro y Modo Oscuro WCAG AAA:**
   > *"Añade un sistema completo y sincronizado de Modo Claro y Modo Oscuro con estado global persistido en `localStorage` (`ctrlme_theme`), clase `.dark` en `documentElement`, compatibilidad limpia con Alto Contraste AAA y paleta oscura con contraste WCAG AAA (`>= 7:1`)."*
9. **Arquitectura visual en una sola fila y escalado de fuente al 100 %, 115 % y 130 %:**
   > *"Quita el botón de Modo Claro/Oscuro de la barra superior y del menú móvil, dejándolo exclusivamente en Ajustes / Centro de Accesibilidad. Mantén la barra de escritorio en una única fila horizontal (`flex-nowrap`) con logo a la izquierda, enlaces concisos al centro y máximo 3 controles compactos a la derecha (idioma, ajustes y acceso o menú desplegable de usuario), cambiando automáticamente a menú hamburguesa antes de desbordarse y evitando alturas rígidas o recortes de texto al escalar al 100 %, 115 % y 130 %."*
10. **Ajuste de secciones en Inicio y actualización de la sección Equipo:**
    > *"quita esta seccion"* *(eliminación de la franja informativa inferior de la página de inicio).*
    >
    > *"En la seccion equipos tienes que cambiar a todos esos 4 que salen y cambiarlos por: JORGE BRIONES GARCIA, JOSE GABRIEL CAÑIZARES VALDERAS, IVÁN COELLO RIVERA, JOSE MANUEL FERNÁNDEZ MORENO"*
    >
    > *"quita estas secciones"* *(eliminación de los textos de rol debajo de los nombres en las tarjetas de equipo).*
11. **Ajuste proporcional del logotipo al ampliar el texto:**
    > *"el logo se ve muy pequeño cuando se agranda el texto"*
12. **Configuración de despliegue en Vercel y actualización de `esbuild`:**
    > *"como configuro el proyecto en vercel?"*
    >
    > *"actualiza la versión de esbuild en tu package.json para que coincida con lo que pide Vite (`^0.28.0`)"*
13. **Actualización de nomenclatura y abreviaturas de los tests:**
    > *"Cambia el nombre de los test, evaluación de hábitos, por diagnóstico de hábitos y su abreviatura sería 'Hábitos' (lo que pondría en la barra superior en web) y auditoría de datos por escáner de datos y su abreviatura sería 'Datos'"*
14. **Documentación en README de normativa de IA, uso responsable y trazabilidad de prompts:**
    > *"ayade en el README la normativa de generacion de IA, con su uso responsable, todos los prompts que se han indicado para desarrollar la web y que el primer html aunque tu no lo sepas fue creado preguntando a gemini pasandole nuestro prorotipo v2 de figma"*
