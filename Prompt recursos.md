    Actúa como desarrollador senior front-end y diseñador UX especializado en productos educativos digitales.

Debes crear una página web interactiva de recursos para emprendedores utilizando una estructura de datos JSON.

El objetivo es construir una interfaz clara, visual, rápida y fácil de explorar, donde los usuarios puedan encontrar tutoriales, guías y herramientas útiles para crear y hacer crecer su negocio.

Entregable

Genera UN único archivo HTML completo que incluya:

HTML

CSS dentro de <style>

JavaScript vanilla dentro de <script>

No usar frameworks ni librerías externas.

El archivo debe funcionar completamente por sí solo.

Restricciones de interfaz

La página NO debe tener:

menú superior

barra de navegación

footer

Debe ser una página directa al contenido.

Título de la página

Título principal:

Recursos para Emprendedores

Subtítulo sugerido:

"Una colección curada de herramientas, tutoriales y guías para ayudarte a construir y hacer crecer tu negocio."

Tipografía

Usar:

font-family: Avenir, Helvetica, Arial, sans-serif;
Colores de marca Empiiu

Colores estructurales:

#443785
#6a3c9e
#747dd8

Uso exclusivo:

#ff5701 → SOLO botones CTA
#9debf6 → SOLO para destacar frases, insights o etiquetas

Usar los colores de forma equilibrada y profesional.

Procesamiento del JSON

Antes de renderizar los recursos, el JavaScript debe procesar los datos.

Eliminación de duplicados

Verificar si existen recursos con el mismo valor en:

spanish_term

Si hay duplicados:

conservar solo el primero

omitir los demás

Esto evita recursos repetidos en la interfaz final.

Categorización automática

El sistema debe clasificar automáticamente cada recurso en categorías basadas en palabras clave del título o la definición.

Categorías:

Marketing

Palabras clave:

TikTok

Instagram

marketing

marca

storytelling

contenido

diferenciación

Ventas

Palabras clave:

propuesta de valor

cliente

conversión

fidelización

CAC

Finanzas

Palabras clave:

margen

costos

punto de equilibrio

ROI

precio

utilidad

rentabilidad

Herramientas digitales

Palabras clave:

Canva

CapCut

WhatsApp

Google Forms

IA

ChatGPT

Claude

Operación y gestión

Palabras clave:

delegar

inventario

productividad

procesos

planificación

logística

Estrategia y mentalidad emprendedora

Palabras clave:

mentalidad

Lean Startup

MVP

Design Thinking

validación

estrategia

Si un recurso no coincide claramente con ninguna categoría:

Ubicarlo en:

Otros recursos útiles

Íconos automáticos por categoría

Cada categoría debe mostrar un icono visual.

Ejemplo sugerido:

Marketing → 📣
Ventas → 💰
Finanzas → 📊
Herramientas digitales → 🧰
Operación → ⚙️
Estrategia → 🧠
Otros → 📚

El icono debe aparecer:

en el filtro

en cada tarjeta del recurso.

Buscador dinámico

Agregar una barra de búsqueda.

Debe permitir filtrar por:

título

descripción

El filtrado debe ocurrir en tiempo real mientras el usuario escribe.

Debe funcionar en conjunto con los filtros de categoría.

Filtros por categorías

Debajo del buscador crear botones de filtro:

Ejemplo:

Todos
Marketing
Ventas
Finanzas
Herramientas digitales
Operación
Estrategia
Otros

Al hacer clic:

mostrar solo esa categoría

aplicar transición suave

Esto evita páginas largas.

Contador dinámico de recursos

Agregar un contador visible que muestre:

Ejemplo:

Mostrando 24 recursos

El contador debe actualizarse automáticamente cuando:

se use el buscador

se cambie de categoría.

Tarjetas de recursos

Cada recurso debe mostrarse como una tarjeta que incluya:

Título
(spanish_term)

Descripción
(definition)

Icono de categoría

Etiqueta de categoría (con color suave)

Botón CTA

Texto:

Ver recurso

Color:

#ff5701

El botón abre el enlace (resource) en una nueva pestaña.

Diseño visual

Tarjetas con:

bordes redondeados

padding amplio

sombra suave

separación generosa

Inspiración visual:

Notion
Airtable
Webflow docs

Grid responsive

Desktop
4 columnas

Tablet
2 columnas

Mobile
1 columna

Animaciones suaves
Aparición de tarjetas

Animación:

fade

leve desplazamiento vertical

Hover en tarjetas

Efecto:

ligera elevación

sombra más profunda

Hover en botón

Ligero aumento de brillo.

Transición entre filtros

Cuando se cambie la categoría:

animación de opacidad suave.

Carga completa de recursos

Para garantizar que el usuario pueda explorar todos los recursos sin interrupciones:

NO implementar lazy loading.

NO implementar paginación.

NO limitar el número de recursos renderizados.

Cuando la página cargue:

mostrar todos los recursos disponibles del JSON.

Cuando el usuario seleccione una categoría:

mostrar todos los recursos pertenecientes a esa categoría inmediatamente.

No debe existir ningún botón de:

Cargar más recursos
Render the full dataset without truncation. Do not limit, paginate or sample the JSON data. All matching resources must be rendered.

Escalabilidad

Crear una sección clara en el código para agregar más recursos.

Ejemplo:

/* DATA SOURCE
Aquí puedes agregar nuevos recursos
sin modificar el resto del código
*/
Estructura del JSON

Cada objeto tiene:

{
 term: string,
 spanish_term: string,
 definition: string,
 resource: string
}
Datos del glosario

Usa exactamente este JSON como fuente de datos:

[
    {
        "term": "Guía Oficial de WhatsApp Business",
        "long_term": "",
        "spanish_term": "Guía Oficial de WhatsApp Business",
        "definition": "Recurso para Migración a Business",
        "resource": "https://business.whatsapp.com/resources/resource-library/step-by-step-guide-to-the-whatsapp-business-app?lang=es_LA"
    },
    {
        "term": "Crear Enlace de WhatsApp",
        "long_term": "",
        "spanish_term": "Crear Enlace de WhatsApp",
        "definition": "Recurso para El Enlace de Ventas",
        "resource": "https://faq.whatsapp.com/425247423114725/?locale=es_LA&cms_platform=iphone"
    },
    {
        "term": "ChatGPT para emprendedores",
        "long_term": "",
        "spanish_term": "ChatGPT para emprendedores",
        "definition": "Recurso para Introducción a la IA (ChatGPT)",
        "resource": "https://www.tiktok.com/@portalmayoristaok/video/7516267842048658694"
    },
    {
        "term": "Tutorial Básico de CapCut",
        "long_term": "",
        "spanish_term": "Tutorial Básico de CapCut",
        "definition": "Recurso para Cortes y Dinamismo en CapCut",
        "resource": "https://www.capcut.com/es-es/resource/capcut-tutorial-for-beginners"
    },
    {
        "term": "Tutoriales de canva ",
        "long_term": "",
        "spanish_term": "Tutoriales de canva ",
        "definition": "Recurso para Diseño Visual en Canva",
        "resource": "https://www.youtube.com/playlist?list=PLXf7oLg89Eli-DL2ItxpqayGrzh28vdkC"
    },
    {
        "term": "Calculadora Horas Laborales",
        "long_term": "",
        "spanish_term": "Calculadora Horas Laborales",
        "definition": "Recurso para Capacidad operativa",
        "resource": "https://www.empiiu.com/herramienta-horas-empiiu"
    },
    {
        "term": "Cómo calcular precios",
        "long_term": "",
        "spanish_term": "Cómo calcular precios",
        "definition": "Recurso para Margen de ganancia",
        "resource": "https://www.youtube.com/watch?v=9baGsfK1T2w"
    },
    {
        "term": "Calcular Punto Equilibrio",
        "long_term": "",
        "spanish_term": "Calcular Punto Equilibrio",
        "definition": "Recurso para Fórmula de equilibrio",
        "resource": "https://www.youtube.com/watch?v=Q5ZC2Xv6Ui0"
    },
    {
        "term": "Guía de WhatsApp Business",
        "long_term": "",
        "spanish_term": "Guía de WhatsApp Business",
        "definition": "Recurso para WhatsApp de empresa",
        "resource": "https://www.youtube.com/watch?v=el4-NbSwhhs"
    },
    {
        "term": "Tutorial Google Forms",
        "long_term": "",
        "spanish_term": "Tutorial Google Forms",
        "definition": "Recurso para Creación del Google Form",
        "resource": "https://www.youtube.com/watch?v=LeGf66M-r60"
    },
    {
        "term": "Tutorial: Cómo crear formularios en Google",
        "long_term": "",
        "spanish_term": "Tutorial: Cómo crear formularios en Google",
        "definition": "Recurso para Adiós al Papel y al Caos",
        "resource": "https://www.google.com/search?q=crear+formulario+en+google+2026&newwindow=1&sca_esv=72595ab23592d5f0&udm=7&biw=1438&bih=625&sxsrf=ANbL-n5nyCygjafxgh_MD52-xuZC4704Ig%3A1771878515950&ei=c7icaf7YOfKYwt0Pg6rR0AI&ved=0ahUKEwi-3pzsufCSAxVyjLAFHQNVFCoQ4dUDCBE&uact=5&oq=crear+formulario+en+google+2026&gs_lp=EhZnd3Mtd2l6LW1vZGVsZXNzLXZpZGVvIh9jcmVhciBmb3JtdWxhcmlvIGVuIGdvb2dsZSAyMDI2MgUQIRigATIFECEYnwUyBRAhGJ8FSOwPUPcDWLUPcAJ4AZABAJgBmwGgAcIFqgEDMC41uAEDyAEA-AEBmAIHoALjBcICChAAGLADGNYEGEfCAgUQABiABMICBhAAGBYYHsICBBAhGBWYAwCIBgGQBgiSBwMyLjWgB-UZsgcDMC41uAfcBcIHBTAuNC4zyAcSgAgA&sclient=gws-wiz-modeless-video#fpstate=ive&vld=cid:a19e1aea,vid:hV-nTaO3NTY,st:0"
    },
    {
        "term": "Cómo vincular Google Forms a Sheets",
        "long_term": "",
        "spanish_term": "Cómo vincular Google Forms a Sheets",
        "definition": "Recurso para Conexión Sheets y Forms",
        "resource": "https://www.youtube.com/watch?v=nXDmkJL9UGI"
    },
    {
        "term": "Cómo añadir varias paradas en Google Maps",
        "long_term": "",
        "spanish_term": "Cómo añadir varias paradas en Google Maps",
        "definition": "Recurso para Mapas Multiparada",
        "resource": "https://www.youtube.com/shorts/ypxBuWwPwqg"
    },
    {
        "term": "Lectura: El Código de Honor",
        "long_term": "",
        "spanish_term": "Lectura: El Código de Honor",
        "definition": "Recurso para Reglas Claras, Amistades Largas",
        "resource": "https://www.entrepreneur.com/growing-a-business/every-team-needs-a-code-of-honor/311403"
    },
    {
        "term": "Video: Cómo diseñar un plan de carrera",
        "long_term": "",
        "spanish_term": "Video: Cómo diseñar un plan de carrera",
        "definition": "Recurso para Niveles de Crecimiento",
        "resource": "https://www.youtube.com/watch?v=NPFI1gh3bjI"
    },
    {
        "term": "Guía: Pasos para delegar con éxito",
        "long_term": "",
        "spanish_term": "Guía: Pasos para delegar con éxito",
        "definition": "Recurso para El Arte de Soltar",
        "resource": "https://asana.com/es/resources/how-to-delegate"
    },
    {
        "term": "Tutorial: Cómo usar HeyGen para tu marca",
        "long_term": "",
        "spanish_term": "Tutorial: Cómo usar HeyGen para tu marca",
        "definition": "Recurso para El Avatar de la Marca",
        "resource": "https://www.google.com/search?q=Tutorial%3A+C%C3%B3mo+usar+HeyGen+para+tu+marca&oq=Tutorial%3A+C%C3%B3mo+usar+HeyGen+para+tu+marca&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIGCAEQRRg60gEHNDgyajBqOagCBrACAfEFnCfiiWXtAFc&sourceid=chrome&ie=UTF-8#fpstate=ive&vld=cid:16d15694,vid:gVJmq8gAtOE,st:0"
    },
    {
        "term": "Video: Cómo escalar un negocio de comida",
        "long_term": "",
        "spanish_term": "Video: Cómo escalar un negocio de comida",
        "definition": "Recurso para Células de Trabajo",
        "resource": "https://www.tiktok.com/@menthaculinary/video/7530426978579549445"
    },
    {
        "term": "Mentalidad Emprendedora",
        "long_term": "",
        "spanish_term": "Mentalidad Emprendedora",
        "definition": "Recurso para Inicia tu camino al control",
        "resource": "https://www.youtube.com/watch?v=qr3gePzYzII"
    },
    {
        "term": "Qué es la propuesta de valor",
        "long_term": "",
        "spanish_term": "Qué es la propuesta de valor",
        "definition": "Recurso para Tu propuesta de valor",
        "resource": "https://www.youtube.com/watch?v=46xFqJTJZLM"
    },
    {
        "term": "Qué es un MVP y para qué sirve",
        "long_term": "",
        "spanish_term": "Qué es un MVP y para qué sirve",
        "definition": "Recurso para Selección del producto estrella",
        "resource": "https://www.youtube.com/shorts/854fabkeI8Y"
    },
    {
        "term": "Cómo costear tus recetas",
        "long_term": "",
        "spanish_term": "Cómo costear tus recetas",
        "definition": "Recurso para Costos directos de insumos",
        "resource": "https://www.youtube.com/watch?v=rM3yPnR17no"
    },
    {
        "term": "Configura tu WhatsApp Business",
        "long_term": "",
        "spanish_term": "Configura tu WhatsApp Business",
        "definition": "Recurso para Perfil de WhatsApp Business",
        "resource": "https://www.youtube.com/watch?v=m3R-tncB28Y"
    },
    {
        "term": "Diseña tu logo en Canva",
        "long_term": "",
        "spanish_term": "Diseña tu logo en Canva",
        "definition": "Recurso para Creación del logo básico",
        "resource": "https://www.youtube.com/watch?v=5Onr532nASc"
    },
    {
        "term": "Video: Cómo crear una Propuesta de Valor",
        "long_term": "",
        "spanish_term": "Video: Cómo crear una Propuesta de Valor",
        "definition": "Recurso para El Corazón del Desayuno",
        "resource": "https://www.youtube.com/watch?v=f9Q7s_x7_78"
    },
    {
        "term": "Diferenciación de Marca",
        "long_term": "",
        "spanish_term": "Diferenciación de Marca",
        "definition": "Recurso para Diferenciación Real",
        "resource": "https://www.youtube.com/watch?v=trI6vH_KxGo"
    },
    {
        "term": "Introducción al Design Thinking",
        "long_term": "",
        "spanish_term": "Introducción al Design Thinking",
        "definition": "Recurso para Diseño de Experiencia",
        "resource": "https://www.youtube.com/watch?v=_u3BNre-o9M"
    },
    {
        "term": "Cómo llenar un BMC",
        "long_term": "",
        "spanish_term": "Cómo llenar un BMC",
        "definition": "Recurso para El Business Model Canvas",
        "resource": "https://www.youtube.com/watch?v=i1Le5GYkBT8"
    },
    {
        "term": "Segmentación de mercado",
        "long_term": "",
        "spanish_term": "Segmentación de mercado",
        "definition": "Recurso para ¿Quién se sienta a la mesa?",
        "resource": "https://www.youtube.com/watch?v=mD9v6_PZ8_8"
    },
    {
        "term": "Atraer clientes extranjeros",
        "long_term": "",
        "spanish_term": "Atraer clientes extranjeros",
        "definition": "Recurso para atraer clientes potenciales extranjeros",
        "resource": "https://www.youtube.com/watch?v=Nn_wEbeXp2k"
    },
    {
        "term": "Validación con Instagram Stories",
        "long_term": "",
        "spanish_term": "Validación con Instagram Stories",
        "definition": "Recurso para Escucha a tu Comunidad",
        "resource": "https://www.youtube.com/watch?v=sU36pI9W7qY"
    },
    {
        "term": "Marketing de boca en boca",
        "long_term": "",
        "spanish_term": "Marketing de boca en boca",
        "definition": "Recurso para De Amigos a Clientes",
        "resource": "https://www.youtube.com/watch?v=Kz6lB_S5n-c"
    },
    {
        "term": "Marca Personal para Emprendedores",
        "long_term": "",
        "spanish_term": "Marca Personal para Emprendedores",
        "definition": "Recurso para Marca Personal Audiovisual",
        "resource": "https://www.youtube.com/watch?v=pW-mXvSsqp8"
    },
    {
        "term": "WhatsApp Business para Negocios",
        "long_term": "",
        "spanish_term": "WhatsApp Business para Negocios",
        "definition": "Recurso para Reservas Sin Estrés",
        "resource": "https://www.youtube.com/watch?v=I6S3N9eD3o0"
    },
    {
        "term": "Estrategia de TikTok para Negocios",
        "long_term": "",
        "spanish_term": "Estrategia de TikTok para Negocios",
        "definition": "Recurso para TikTok para Visibilidad",
        "resource": "https://www.youtube.com/watch?v=3u_M6D3p0Yc"
    },
    {
        "term": "Tutorial de CapCut para comida",
        "long_term": "",
        "spanish_term": "Tutorial de CapCut para comida",
        "definition": "Recurso para Contenido que 'Antoja'",
        "resource": "https://www.youtube.com/watch?v=H74k9u7uRCI"
    },
    {
        "term": "Planificación de Mise en Place",
        "long_term": "",
        "spanish_term": "Planificación de Mise en Place",
        "definition": "Recurso para El Buffet Eficiente",
        "resource": "https://www.youtube.com/watch?v=vV1pYvL_fIk"
    },
    {
        "term": "Cómo delegar con éxito",
        "long_term": "",
        "spanish_term": "Cómo delegar con éxito",
        "definition": "Recurso para Tu Equipo de Apoyo",
        "resource": "https://www.youtube.com/watch?v=9_t6XpXfRzM"
    },
    {
        "term": "Organización de eventos en casa",
        "long_term": "",
        "spanish_term": "Organización de eventos en casa",
        "definition": "Recurso para Logística en el Jardín",
        "resource": "https://www.youtube.com/watch?v=p6Qp66R1F5k"
    },
    {
        "term": "Gestión de tareas para emprendedores",
        "long_term": "",
        "spanish_term": "Gestión de tareas para emprendedores",
        "definition": "Recurso para Checklist de Producción",
        "resource": "https://www.youtube.com/watch?v=FqS_xXf_u6U"
    },
    {
        "term": "Finanzas para no financieros",
        "long_term": "",
        "spanish_term": "Finanzas para no financieros",
        "definition": "Recurso para Amigándote con los Números",
        "resource": "https://www.youtube.com/watch?v=KzU4pUu_u7I"
    },
    {
        "term": "Cómo costear una receta",
        "long_term": "",
        "spanish_term": "Cómo costear una receta",
        "definition": "Recurso para Costos de Ingredientes",
        "resource": "https://www.youtube.com/watch?v=4L-fS37S7wY"
    },
    {
        "term": "Cómo calcular tu precio por hora",
        "long_term": "",
        "spanish_term": "Cómo calcular tu precio por hora",
        "definition": "Recurso para El Valor de tu Tiempo",
        "resource": "https://www.youtube.com/watch?v=Vl8I3Kx0kR4"
    },
    {
        "term": "Costos fijos vs variables",
        "long_term": "",
        "spanish_term": "Costos fijos vs variables",
        "definition": "Recurso para Costos Fijos Ocultos",
        "resource": "https://www.youtube.com/watch?v=H7m9y-T0lF4"
    },
    {
        "term": "Calcular Punto de Equilibrio",
        "long_term": "",
        "spanish_term": "Calcular Punto de Equilibrio",
        "definition": "Recurso para Punto de Equilibrio",
        "resource": "https://www.youtube.com/watch?v=mC6Hoz9uXpE"
    },
    {
        "term": "Estrategias de precios",
        "long_term": "",
        "spanish_term": "Estrategias de precios",
        "definition": "Recurso para Fijando el Precio Justo",
        "resource": "https://www.youtube.com/watch?v=vV77m_9uR00"
    },
    {
        "term": "Costos de personal en gastronomía",
        "long_term": "",
        "spanish_term": "Costos de personal en gastronomía",
        "definition": "Recurso para Pago Justo a Colaboradores",
        "resource": "https://www.youtube.com/watch?v=Xh0mGOfv0kI"
    },
    {
        "term": "Margen de utilidad explicado",
        "long_term": "",
        "spanish_term": "Margen de utilidad explicado",
        "definition": "Recurso para Tu Margen de Ganancia",
        "resource": "https://www.youtube.com/watch?v=8p_hL00f7oQ"
    },
    {
        "term": "Producto Mínimo Viable",
        "long_term": "",
        "spanish_term": "Producto Mínimo Viable",
        "definition": "Recurso para El Mínimo Viable",
        "resource": "https://www.youtube.com/watch?v=R9S_0_K7C6U"
    },
    {
        "term": "Cocreación y Alianzas",
        "long_term": "",
        "spanish_term": "Cocreación y Alianzas",
        "definition": "Recurso para Alianzas con Amigas",
        "resource": "https://www.youtube.com/watch?v=XvK_6uT8vj8"
    },
    {
        "term": "Cómo pedir feedback a clientes",
        "long_term": "",
        "spanish_term": "Cómo pedir feedback a clientes",
        "definition": "Recurso para Feedback Constructivo",
        "resource": "https://www.youtube.com/watch?v=hJ_0x1m8_jA"
    },
    {
        "term": "Método Lean Startup para iterar",
        "long_term": "",
        "spanish_term": "Método Lean Startup para iterar",
        "definition": "Recurso para Ajuste del Modelo",
        "resource": "https://www.youtube.com/watch?v=Opx_7P_q9-M"
    },
    {
        "term": "Crear talleres y cursos",
        "long_term": "",
        "spanish_term": "Crear talleres y cursos",
        "definition": "Recurso para Diversificación: Clases",
        "resource": "https://www.youtube.com/watch?v=F_fP4UvL9sE"
    },
    {
        "term": "Mindfulness para emprendedores",
        "long_term": "",
        "spanish_term": "Mindfulness para emprendedores",
        "definition": "Recurso para Salud Emocional y Negocio",
        "resource": "https://www.youtube.com/watch?v=7YpI6z0YFhA"
    },
    {
        "term": "Guía: Qué es un Plan de Acción",
        "long_term": "",
        "spanish_term": "Guía: Qué es un Plan de Acción",
        "definition": "Recurso para Tu camino hacia Maisa",
        "resource": "https://asana.com/es/resources/action-plan"
    },
    {
        "term": "Cómo hacer un inventario básico",
        "long_term": "",
        "spanish_term": "Cómo hacer un inventario básico",
        "definition": "Recurso para Diagnóstico de Recursos",
        "resource": "https://www.youtube.com/watch?v=E91nhVsCv3c"
    },
    {
        "term": "Delegar para crecer",
        "long_term": "",
        "spanish_term": "Delegar para crecer",
        "definition": "Recurso para Mapa de Habilidades",
        "resource": "https://anatrenza.com/importancia-delegar-crecimiento-empresarial/"
    },
    {
        "term": "Storytelling de marca",
        "long_term": "",
        "spanish_term": "Storytelling de marca",
        "definition": "Recurso para Definición del Concepto",
        "resource": "https://www.youtube.com/watch?v=LE_OewPOxvE"
    },
    {
        "term": "Productividad para emprendedores",
        "long_term": "",
        "spanish_term": "Productividad para emprendedores",
        "definition": "Recurso para Gestión del Tiempo",
        "resource": "https://www.iebschool.com/hub/mejorar-productividad-emprendedor-creacion-empresas/"
    },
    {
        "term": "Calcula tus costos de materiales",
        "long_term": "",
        "spanish_term": "Calcula tus costos de materiales",
        "definition": "Recurso para Materiales al Detalle",
        "resource": "https://www.google.com/search?newwindow=1&sca_esv=57ab64e06544be1e&sxsrf=ANbL-n60NBqGgUYiDEb-nVhYxI5Y01hppQ:1772833512061&udm=7&fbs=ADc_l-bpk8W4E-qsVlOvbGJcDwpnOBVJztdmfPUwciK9aMW8m4JpibKX1EDcNMK6yt5lPZcncEMf0VNnk2CQqnSZY8q8ZQ0VU-jKLPs-2RMvgHyNuN1bvSw5jjcQcwhNq_ECAGZjzRSqO1UPO6vyt6RIAGXSai2vr9kh38osZqPBtD072JSpOB3PCFhqr06VwgYmQahbOa2kTcbckyWPFaNylcITFm4FBaVhUH6Mm20RyY_v51KM69E&q=calcular+los+costos+de+los+materiales+en+marroquineria&sa=X&ved=2ahUKEwirzu29n4yTAxWEaDABHcCmHs4QtKgLegQIGhAB&biw=1440&bih=645&dpr=2#fpstate=ive&vld=cid:e974c312,vid:UxoL9JsxNqQ,st:0"
    },
    {
        "term": "Poner precio a tu mano de obra",
        "long_term": "",
        "spanish_term": "Poner precio a tu mano de obra",
        "definition": "Recurso para Valorando tu Tiempo",
        "resource": "https://www.google.com/search?newwindow=1&sa=X&sca_esv=57ab64e06544be1e&sxsrf=ANbL-n7vOkRPVPYJd_qJnt4VX8Ap98mGQw:1772833717573&udm=7&fbs=ADc_l-bpk8W4E-qsVlOvbGJcDwpn60DczFdcvPnuv8WQohHLTaMb_WtLz8zQ41bNqiqMK_04Ozv42qQXGXRTVAFht9zrxKRrC957s7UePa8UGAP5emsJINUukcK1IFL3ND2_x73iSq1CzFQe_Jak9E6E7is2JiGkz3piUHTOC2-QIkzUMPX66UF3UWc1wwIernwtJxMP5eDr6XDbWEPGBNIXtVlfBx2ifnPGYqpr4niFLR7KDUcgso0&q=poner+precio+a+la+mano+de+obra&ved=2ahUKEwjjh-2foIyTAxUoTjABHeb8MPkQtKgLegQIDBAB&biw=1440&bih=645&dpr=2#fpstate=ive&vld=cid:45345821,vid:gq_SS24IQdY,st:0"
    },
    {
        "term": "Plantilla de costos Excel",
        "long_term": "",
        "spanish_term": "Plantilla de costos Excel",
        "definition": "Recurso para Costo Total de Producción",
        "resource": "https://www.google.com/search?newwindow=1&sca_esv=57ab64e06544be1e&sxsrf=ANbL-n6Xa1w6MJz8kKKj-_Q7ziwRMxVzkw:1772833859367&udm=7&fbs=ADc_l-bpk8W4E-qsVlOvbGJcDwpn60DczFdcvPnuv8WQohHLTaMb_WtLz8zQ41bNqiqMK_2tAHCL8fGF2xU6_n5bwc1VQnfR-2i3m-Hxw8AVipIz45kzFjjDCxYaze00BT7L6r9jskn6XEYEdpuNPF3Q09fLgLbNQMsSCb7Clb7u6z4_SxS5TH1Cjo4yXOSLe7ZEfuKq-ee1NA2ljk7_iLjEEAgh_ElWAdmg2Xv_Kl0Ec9Sdf_a98Xc&q=plantilla+de+costos+en+excel+gratis&sa=X&ved=2ahUKEwjXuLvjoIyTAxXYQTABHcOqLlYQtKgLegQIGBAB&biw=1440&bih=645&dpr=2#fpstate=ive&vld=cid:4b2c0191,vid:0jnXnsPHJGk,st:0"
    },
    {
        "term": "Patchwork: Combinar telas",
        "long_term": "",
        "spanish_term": "Patchwork: Combinar telas",
        "definition": "Recurso para Unión de Técnicas",
        "resource": "https://www.google.com/search?newwindow=1&sca_esv=57ab64e06544be1e&sxsrf=ANbL-n6cUc-XAu0qtTL19OdHM4PfXMLjOg:1772833985027&udm=7&fbs=ADc_l-bpk8W4E-qsVlOvbGJcDwpn60DczFdcvPnuv8WQohHLTaMb_WtLz8zQ41bNqiqMK_0GCDA2eBSrpJajLJh54y7KaCHLPvoYcuFrrCOzk_nugrV4iIWfPa091uWzhe1c92-JzF-rN68BLKtfLAyu3BJu7h4s0gVaklPerkyVM83e84uGwH1ulfguqBOOfRuJJCY4EsZdnbfBWJGjulqj5odSFoSEQKGQl6CTwdYSr-gxd-x2on4&q=que+es+Patchwork:+Combinar+telas&sa=X&ved=2ahUKEwjhk7GfoYyTAxWEQjABHf86I2EQtKgLegQIFxAB&biw=1440&bih=645&dpr=2#fpstate=ive&vld=cid:b544201c,vid:jPA6akdPWGU,st:0"
    },
    {
        "term": "Cómo hacer un bolso forrado",
        "long_term": "",
        "spanish_term": "Cómo hacer un bolso forrado",
        "definition": "Recurso para Finalización del Prototipo",
        "resource": "https://www.youtube.com/watch?v=mhWtxyHVWCw"
    },
    {
        "term": "Tutorial básico de Canva",
        "long_term": "",
        "spanish_term": "Tutorial básico de Canva",
        "definition": "Recurso para Poesía en el Producto",
        "resource": "https://www.youtube.com/watch?v=pIl-JKvHj3A"
    },
    {
        "term": "Cómo calcular el margen de ganancia",
        "long_term": "",
        "spanish_term": "Cómo calcular el margen de ganancia",
        "definition": "Recurso para Margen de Ganancia",
        "resource": "https://www.tiktok.com/@timoteo_garcia/video/7470158118891031863"
    },
    {
        "term": "Calculadora Punto de Equilibrio",
        "long_term": "",
        "spanish_term": "Calculadora Punto de Equilibrio",
        "definition": "Recurso para Punto de Equilibrio",
        "resource": "https://www.pymesfuturo.com/puntodequilibrio.php"
    },
    {
        "term": "Cómo validar tu idea de negocio",
        "long_term": "",
        "spanish_term": "Cómo validar tu idea de negocio",
        "definition": "Recurso para Círculo de Confianza",
        "resource": "https://kaizen.com/es/insights-es/validar-ideas-negocio/"
    },
    {
        "term": "Fotografía de producto con celular",
        "long_term": "",
        "spanish_term": "Fotografía de producto con celular",
        "definition": "Recurso para Sesión Fotográfica Casera",
        "resource": "https://www.youtube.com/watch?v=dJfroXxjSBw"
    },
    {
        "term": "Prompts para vender productos",
        "long_term": "",
        "spanish_term": "Prompts para vender productos",
        "definition": "Recurso para ChatGPT para Contenidos",
        "resource": "https://blog.hubspot.es/sales/prompt-ia-ventas"
    },
    {
        "term": "Capital Semilla",
        "long_term": "",
        "spanish_term": "Capital Semilla",
        "definition": "Recurso para Plan de Convocatorias",
        "resource": "https://www.creame.com.co/capital-semilla"
    },
    {
        "term": "Guía: La verdad de emprender: Mentalidad y cultura",
        "long_term": "",
        "spanish_term": "Guía: La verdad de emprender: Mentalidad y cultura",
        "definition": "Recurso para Bienvenida a tu Plan de Acción",
        "resource": "https://www.youtube.com/watch?v=BXrbQiZ7aaU"
    },
    {
        "term": "Video: Errores financieros comunes",
        "long_term": "",
        "spanish_term": "Video: Errores financieros comunes",
        "definition": "Recurso para Sinceridad Financiera",
        "resource": "https://www.instagram.com/reels/DVKTUpBgtMg/"
    },
    {
        "term": "Video: Cómo calcular costos de envío",
        "long_term": "",
        "spanish_term": "Video: Cómo calcular costos de envío",
        "definition": "Recurso para Tu Matriz Logística",
        "resource": "https://www.youtube.com/watch?v=BwLiB31PzDI"
    },
    {
        "term": "Video: Cómo calcular el margen de utilidad",
        "long_term": "",
        "spanish_term": "Video: Cómo calcular el margen de utilidad",
        "definition": "Recurso para Margen Mínimo de Supervivencia",
        "resource": "https://www.youtube.com/watch?v=Tu76SZILjss"
    },
    {
        "term": "Gestión de inventarios pequeños",
        "long_term": "",
        "spanish_term": "Gestión de inventarios pequeños",
        "definition": "Recurso para Adiós al Drop-shipping",
        "resource": "https://www.youtube.com/watch?v=s_GBs0V4cR0"
    },
    {
        "term": "Video: Separar finanzas personales",
        "long_term": "",
        "spanish_term": "Video: Separar finanzas personales",
        "definition": "Recurso para Cuentas Separadas YA",
        "resource": "https://www.youtube.com/shorts/zkOaCfv9esg"
    },
    {
        "term": "Trámites Cámara de Comercio",
        "long_term": "",
        "spanish_term": "Trámites Cámara de Comercio",
        "definition": "Recurso para Formalización Gradual",
        "resource": "https://www.ccb.org.co/tramites-y-consultas-registrales"
    },
    {
        "term": "Video: Cómo reactivar una cuenta de IG",
        "long_term": "",
        "spanish_term": "Video: Cómo reactivar una cuenta de IG",
        "definition": "Recurso para El Renacer de tus Redes",
        "resource": "https://www.tiktok.com/@lookeotuperfil/video/7394893434697305350?lang=es"
    },
    {
        "term": "Tutorial: Catálogo WhatsApp Business",
        "long_term": "",
        "spanish_term": "Tutorial: Catálogo WhatsApp Business",
        "definition": "Recurso para Catálogo en WhatsApp Business",
        "resource": "https://www.youtube.com/watch?v=uArdPxgdeok"
    },
    {
        "term": "Mapeo de procesos para servicios",
        "long_term": "",
        "spanish_term": "Mapeo de procesos para servicios",
        "definition": "Recurso para Anatomía del Diagnóstico",
        "resource": "https://asana.com/es/resources/process-mapping"
    },
    {
        "term": "Cómo definir el tono de voz de marca",
        "long_term": "",
        "spanish_term": "Cómo definir el tono de voz de marca",
        "definition": "Recurso para El Diccionario de Juliana",
        "resource": "https://asana.com/es/resources/brand-voice"
    },
    {
        "term": "Guía básica de Claude para creadores",
        "long_term": "",
        "spanish_term": "Guía básica de Claude para creadores",
        "definition": "Recurso para Duelo de Gigantes: LLMs",
        "resource": "https://www.eesel.ai/es/blog/using-claude-to-create-content"
    },
    {
        "term": "Diseño de reportes en Canva",
        "long_term": "",
        "spanish_term": "Diseño de reportes en Canva",
        "definition": "Recurso para El Esqueleto del Manual",
        "resource": "https://www.canva.com/es_co/crear/reportes/"
    },
    {
        "term": "Prompt Engineering para emprendedores",
        "long_term": "",
        "spanish_term": "Prompt Engineering para emprendedores",
        "definition": "Recurso para Fórmula del Prompt Profesional",
        "resource": "https://vilmanunez.com/ultra-prompts-metodologia-de-ingenieria-de-prompts-avanzada-para-lideres-emprendedores-y-duenos-de-negocio/"
    },
    {
        "term": "Humanizar contenidos generados por IA",
        "long_term": "",
        "spanish_term": "Humanizar contenidos generados por IA",
        "definition": "Recurso para Inyección de Intuición",
        "resource": "https://www.zerogpt.com/es/ai-humanizer"
    },
    {
        "term": "Técnica para mejorar la productividad",
        "long_term": "",
        "spanish_term": "Técnica para mejorar la productividad",
        "definition": "Recurso para El Flujo de Trabajo 'Click & Go'",
        "resource": "https://www.youtube.com/shorts/ZenvyoQw2rk"
    },
    {
        "term": "Cómo escalar una empresa de servicios",
        "long_term": "",
        "spanish_term": "Cómo escalar una empresa de servicios",
        "definition": "Recurso para De Mentora a Estratega",
        "resource": "https://www.youtube.com/watch?v=8703v_jHXCQ"
    },
    {
        "term": "Propuestas de Valor para E-commerce",
        "long_term": "",
        "spanish_term": "Propuestas de Valor para E-commerce",
        "definition": "Recurso para El Valor de la Exclusividad",
        "resource": "https://fomo.com/blog/value-proposition-examples"
    },
    {
        "term": "Mapa de Empatía paso a paso",
        "long_term": "",
        "spanish_term": "Mapa de Empatía paso a paso",
        "definition": "Recurso para Mapa de Empatía Financiera",
        "resource": "https://www.rdstation.com/blog/es/mapa-de-empatia/"
    },
    {
        "term": "Articulo: Segmentación de clientes",
        "long_term": "",
        "spanish_term": "Articulo: Segmentación de clientes",
        "definition": "Recurso para Segmentación por Rentabilidad",
        "resource": "https://www.shopify.com/co/blog/segmentacion-de-mercado"
    },
    {
        "term": "Cómo validar ideas de negocio",
        "long_term": "",
        "spanish_term": "Cómo validar ideas de negocio",
        "definition": "Recurso para Validación de Mercado Online",
        "resource": "https://www.bbvaspark.com/es/noticias/como-validar-idea-de-negocio/"
    },
    {
        "term": "Calculadora de costos de importación",
        "long_term": "",
        "spanish_term": "Calculadora de costos de importación",
        "definition": "Recurso para Costo Unitario de Importación",
        "resource": "https://www.empiiu.com/calculadora-importaciones"
    },
    {
        "term": "Gestión de inventarios para PYMES",
        "long_term": "",
        "spanish_term": "Gestión de inventarios para PYMES",
        "definition": "Recurso para Costo de Inventario Quieto",
        "resource": "https://almagrario.com/blog/gestion-de-inventarios-para-pymes-en-colombia-claves-del-exito/"
    },
    {
        "term": "Importancia del packaging en costos",
        "long_term": "",
        "spanish_term": "Importancia del packaging en costos",
        "definition": "Recurso para El Costo del Unboxing Premium",
        "resource": "https://www.tiktok.com/@thevavig/video/7421771328803409158"
    },
    {
        "term": "Comisiones Mercado Pago Colombia",
        "long_term": "",
        "spanish_term": "Comisiones Mercado Pago Colombia",
        "definition": "Recurso para Comisiones de Pasarelas",
        "resource": "https://www.mercadopago.com.co/ayuda/costos-recibir-pagos_220"
    },
    {
        "term": "Cómo calcular el margen de utilidad",
        "long_term": "",
        "spanish_term": "Cómo calcular el margen de utilidad",
        "definition": "Recurso para Estrategia de Margen Bruto",
        "resource": "https://www.tiktok.com/@capital_inteligente/video/7584612553058176268?q=C%C3%B3mo%20calcular%20el%20margen%20de%20utilidad&t=1771530744868"
    },
    {
        "term": "Cómo calcular el costo de tu hora",
        "long_term": "",
        "spanish_term": "Cómo calcular el costo de tu hora",
        "definition": "Recurso para El Valor de Tu Tiempo",
        "resource": "https://www.tiktok.com/@deudas.sinenredos/video/7600182831159004437?q=C%C3%B3mo%20calcular%20el%20costo%20de%20tu%20hora&t=1771530798971"
    },
    {
        "term": "Configurar respuestas rápidas en WhatsApp",
        "long_term": "",
        "spanish_term": "Configurar respuestas rápidas en WhatsApp",
        "definition": "Recurso para Automatización de WhatsApp",
        "resource": "https://faq.whatsapp.com/1791149784551042/?locale=es_LA&cms_platform=android"
    },
    {
        "term": "Qué es el CAC y cómo medirlo",
        "long_term": "",
        "spanish_term": "Qué es el CAC y cómo medirlo",
        "definition": "Recurso para Costo de Adquisición (CAC)",
        "resource": "https://www.tiktok.com/@byliliantraverso/video/7522667637097139512"
    },
    {
        "term": "Estrategias de fidelización por WhatsApp",
        "long_term": "",
        "spanish_term": "Estrategias de fidelización por WhatsApp",
        "definition": "Recurso para Retención y Recompra",
        "resource": "https://business.whatsapp.com/blog/build-brand-loyalty-through-conversational-messaging?lang=es_LA"
    },
    {
        "term": "ROI, ROAS y Conversión",
        "long_term": "",
        "spanish_term": "ROI, ROAS y Conversión",
        "definition": "Recurso para Retorno de Inversión (ROI)",
        "resource": "https://www.tiktok.com/@burdoaudiovisual/video/7532244967494864136"
    },
    {
        "term": "Guía básica de Facebook Ads 2024",
        "long_term": "",
        "spanish_term": "Guía básica de Facebook Ads 2024",
        "definition": "Recurso para Presupuesto de Ads",
        "resource": "https://www.youtube.com/watch?v=cMq2pmf4Fl4"
    },
    {
        "term": "Calculadora de Punto de Equilibrio",
        "long_term": "",
        "spanish_term": "Calculadora de Punto de Equilibrio",
        "definition": "Recurso para Punto de Equilibrio Mensual",
        "resource": "https://www.plandemejora.com/calculadora-punto-equilibrio/"
    },
    {
        "term": "Cómo crear un fondo de emergencia",
        "long_term": "",
        "spanish_term": "Cómo crear un fondo de emergencia",
        "definition": "Recurso para Fondo de Imprevistos",
        "resource": "https://www.google.com/search?newwindow=1&sca_esv=d9206005abff93d2&sxsrf=ANbL-n4PpCs0cE_EEe6gwwEorOj0bsgIHQ:1771531135802&udm=7&fbs=ADc_l-YpKcnEWtgFdQBLOEgy0nTBq19033OnNlSXzTICSahSyl42z_dt5m9jUzaAvwsPPWMe42hUlAg4pCfhhyPGDd3RgYpl7q5cKQfc4EhfxcGSF4Fk0U5vZSiZZhkFqJdCcXcdnzNyPKvV8NQVGAulUi0xCs0GK3atnKfp8VOKtyhndUr2OMuVVgcDMMdOJpQsUm8_SDA1BN9WwrL4c_NYjlJGlenrjpddQ8SBJejAd2i1kLutPGw&q=C%C3%B3mo+crear+un+fondo+de+emergencia+empresarial&sa=X&ved=2ahUKEwjqj7vgq-aSAxU9RTABHXiGCGcQtKgLegQIFxAB&biw=1440&bih=645&dpr=2#fpstate=ive&vld=cid:c6fd1292,vid:xw2IViHSH7Q,st:0"
    }
]

Resultado esperado

Una página que:

elimina duplicados automáticamente

clasifica recursos por categoría

muestra iconos por categoría

permite filtrar por botones

incluye buscador en tiempo real

muestra contador dinámico de resultados

carga recursos progresivamente

tiene animaciones suaves

usa identidad visual de Empiiu

funciona perfecto en desktop y móvil

permite agregar recursos fácilmente