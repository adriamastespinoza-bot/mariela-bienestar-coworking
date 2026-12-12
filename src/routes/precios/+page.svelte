<script lang="ts">
    import { crearEnlaceWhatsapp } from '$lib/contacto';

    const enlacesWhatsapp = {
        visita: crearEnlaceWhatsapp(
            'Hola, me gustaría concertar una visita para conocer BienEstar Patraix.'
        ),

        hora: crearEnlaceWhatsapp(
            'Hola, quisiera consultar la tarifa de 1 hora en BienEstar Patraix.'
        ),

        bono: crearEnlaceWhatsapp(
            'Hola, quisiera consultar el bono de 10 horas de BienEstar Patraix.'
        ),

        semanal: crearEnlaceWhatsapp(
            'Hola, quisiera consultar la modalidad de uso semanal de BienEstar Patraix.'
        ),

        mensual: crearEnlaceWhatsapp(
            'Hola, quisiera consultar la tarifa de uso mensual de BienEstar Patraix.'
        )
    };
</script>

<svelte:head>
    <!-- =================================================
        SEO
        Aquí puedes modificar el título y la descripción
        que aparecen en los resultados de los buscadores.
        ================================================= -->

    <title>Precios y tarifas de alquiler de cabinas | BienEstar Patraix</title>

    <meta
        name="description"
        content="Consulta las tarifas de alquiler de cabinas de BienEstar Patraix en Valencia: una hora, bono de 10 horas, uso semanal y tarifa mensual."
    />

    <!-- Información para compartir la página en redes sociales -->
    <meta
        property="og:title"
        content="Precios y tarifas | BienEstar Patraix"
    />

    <meta
        property="og:description"
        content="Encuentra la modalidad de alquiler que mejor se adapta a tu consulta profesional en BienEstar Patraix, Valencia."
    />

    <meta property="og:type" content="website" />
</svelte:head>


<!-- =====================================================
     PÁGINA DE PRECIOS Y TARIFAS
     Ruta del archivo: src/routes/precios/+page.svelte

     IMPORTANTE:
     El encabezado y el pie de página los aporta
     src/routes/+layout.svelte. No los dupliques aquí.
     ===================================================== -->

<main class="pagina-precios">

    <!-- =================================================
         SECCIÓN 1: PRESENTACIÓN PRINCIPAL
         Aquí puedes cambiar el título, la descripción,
         los botones y la fotografía principal.
         ================================================= -->

    <section class="precios-hero" aria-labelledby="titulo-precios">

        <div class="precios-contenedor hero-grid">

            <!-- Columna izquierda: presentación -->

            <div class="hero-texto">

                <p class="precios-etiqueta">
                    ESPACIO TERAPÉUTICO · VALENCIA
                </p>

                <p class="hero-sobretitulo">
                    Coworking
                </p>

                <h1 id="titulo-precios">
                    Un espacio para tu profesión,
                    <em>un lugar para crecer.</em>
                </h1>

                <!-- Separador decorativo -->

                <div class="hero-separador" aria-hidden="true">
                    <span></span>
                    <b>✦</b>
                    <span></span>
                </div>

                <p class="hero-descripcion">
                    Cabinas acondicionadas para terapeutas,
                    psicólogos y profesionales del bienestar.
                    Elige la modalidad que encaje con tu forma
                    de trabajar.
                </p>

                <!-- Botones principales -->

                <div class="hero-acciones">

                    <!-- Lleva directamente a las tarifas -->

                    <a class="boton boton-principal" href="#tarifas">
                        Ver tarifas
                    </a>

                    <!-- Abre una consulta por WhatsApp -->

                    <a
                        class="boton boton-secundario"
                        href={enlacesWhatsapp.visita}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Consultar por WhatsApp sobre una visita a BienEstar Patraix (se abre en una pestaña nueva)"
                    >
                        Consultar una visita ↗
                    </a>

                </div>

            </div>


            <!-- Columna derecha: fotografía principal.
                 Para cambiarla, modifica el atributo src.
                 Las imágenes deben estar dentro de static/imagenes. -->

            <div class="hero-imagen-wrap">

                <img
                    class="hero-imagen"
                    src="/imagenes/D83145B9-3F6C-451A-AE2B-49307977745E.webp"
                    alt="sala de conferencias."
                    width="1200"
                    height="900"
                    loading="eager"
                    fetchpriority="high"
                    decoding="async"
                />

                <!-- Etiqueta superpuesta sobre la fotografía -->

                <div class="hero-sello">

                    <span class="sello-titulo">
                        Espacios preparados
                    </span>

                    <span class="sello-texto">
                        para acompañar tu práctica profesional.
                    </span>

                </div>

            </div>

        </div>

    </section>



    <!-- =================================================
         SECCIÓN 2: TARIFAS
         Aquí se encuentran los cuatro planes de alquiler.

         Para modificar un precio, busca el importe dentro
         de la tarjeta correspondiente.
         Para cambiar el texto, edita su descripción.
         ================================================= -->

    <section
        class="tarifas-seccion"
        id="tarifas"
        aria-labelledby="tarifas-titulo"
    >

        <div class="precios-contenedor">

            <!-- Título de la sección -->

            <header class="seccion-encabezado">

                <p class="precios-etiqueta">
                    ELIGE TU MODALIDAD
                </p>

                <h2 id="tarifas-titulo">
                    Tarifas de alquiler de cabinas
                </h2>

                <p>
                    Opciones flexibles para sesiones puntuales
                    o para profesionales habituales.
                </p>

            </header>


            <!-- Cuadrícula de las cuatro tarifas -->

            <div class="tarifas-grid">


                <!-- =========================================
                     TARIFA 1: UNA HORA
                     Modifica aquí el precio de 15 € y su
                     descripción o el mensaje de WhatsApp.
                     ========================================= -->

                <article class="tarifa-card tarifa-card--verde">

                    <!-- Icono decorativo de reloj -->

                    <div class="tarifa-icono" aria-hidden="true">

                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.7"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <circle cx="12" cy="12" r="9"></circle>
                            <path d="M12 7v5l3 2"></path>
                        </svg>

                    </div>

                    <p class="tarifa-categoria">
                        USO PUNTUAL
                    </p>

                    <h3>1 hora</h3>

                    <p class="tarifa-precio">
                        <span>15</span> €
                    </p>

                    <p class="tarifa-descripcion">
                        Ideal para una sesión puntual o para
                        probar el espacio.
                    </p>

                    <ul class="tarifa-detalles">
                        <li>Reserva por una hora</li>
                        <li>Sin contratar un bono</li>
                    </ul>

                    <!-- Botón para consultar esta tarifa -->

                    <a
                        class="tarifa-boton"
                        href={enlacesWhatsapp.hora}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Consultar por WhatsApp la tarifa de una hora (se abre en una pestaña nueva)"
                    >
                        Consultar disponibilidad
                        <span aria-hidden="true">↗</span>
                    </a>

                </article>



                <!-- =========================================
                     TARIFA 2: BONO DE 10 HORAS
                     El precio actual es de 120 €, equivalente
                     a 12 € por hora.
                     ========================================= -->

                <article class="tarifa-card tarifa-card--crema">

                    <!-- Icono decorativo de bono -->

                    <div class="tarifa-icono" aria-hidden="true">

                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.7"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z"></path>
                            <path d="M8 9h8M8 12h5M8 15h4"></path>
                        </svg>

                    </div>

                    <p class="tarifa-categoria">
                        BONO FLEXIBLE
                    </p>

                    <h3>Bono 10 horas</h3>

                    <p class="tarifa-precio">
                        <span>120</span> €
                    </p>

                    <p class="tarifa-unidad">
                        12 € por hora
                    </p>

                    <p class="tarifa-descripcion">
                        Más flexibilidad para organizar tu
                        actividad profesional.
                    </p>

                    <ul class="tarifa-detalles">
                        <li>10 horas de uso</li>
                        <li>Para organizar tus sesiones</li>
                    </ul>

                    <!-- Botón de consulta del bono -->

                    <a
                        class="tarifa-boton"
                        href={enlacesWhatsapp.bono}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Consultar por WhatsApp el bono de diez horas (se abre en una pestaña nueva)"
                    >
                        Consultar el bono
                        <span aria-hidden="true">↗</span>
                    </a>

                </article>



                <!-- =========================================
                     TARIFA 3: USO SEMANAL
                     El importe indicado es 220 € por mes.
                     Comprueba las condiciones exactas de los
                     turnos antes de publicar la información.
                     ========================================= -->

                <article class="tarifa-card tarifa-card--verde">

                    <!-- Icono decorativo de calendario -->

                    <div class="tarifa-icono" aria-hidden="true">

                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.7"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <rect x="3.5" y="5" width="17" height="16" rx="2"></rect>
                            <path d="M7.5 3v4M16.5 3v4M3.5 9.5h17M7 13h2M12 13h2M7 17h2"></path>
                        </svg>

                    </div>

                    <p class="tarifa-categoria">
                        USO RECURRENTE
                    </p>

                    <h3>Uso semanal</h3>

                    <p class="tarifa-precio">
                        <span>220</span> €
                    </p>

                    <p class="tarifa-unidad">
                        por mes
                    </p>

                    <p class="tarifa-descripcion">
                        Tu espacio fijo en los mismos turnos
                        semanales.
                    </p>

                    <ul class="tarifa-detalles">
                        <li>Turnos semanales fijos</li>
                        <li>Más continuidad para tu consulta</li>
                    </ul>

                    <!-- Botón para consultar disponibilidad -->

                    <a
                        class="tarifa-boton"
                        href={enlacesWhatsapp.semanal}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Consultar por WhatsApp la tarifa de uso semanal (se abre en una pestaña nueva)"
                    >
                        Consultar turnos
                        <span aria-hidden="true">↗</span>
                    </a>

                </article>



                <!-- =========================================
                     TARIFA 4: USO MENSUAL
                     Esta tarjeta está destacada visualmente.
                     Para cambiar el distintivo, modifica
                     el texto "Mejor opción".
                     ========================================= -->

                <article class="tarifa-card tarifa-card--destacada">

                    <span class="tarifa-insignia">
                        Mejor opción
                    </span>

                    <!-- Icono decorativo de calendario -->

                    <div class="tarifa-icono" aria-hidden="true">

                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.7"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <rect x="3.5" y="5" width="17" height="16" rx="2"></rect>
                            <path d="M7.5 3v4M16.5 3v4M3.5 9.5h17M8 13h2M14 13h2M8 17h8"></path>
                        </svg>

                    </div>

                    <p class="tarifa-categoria">
                        USO HABITUAL
                    </p>

                    <h3>Uso mensual</h3>

                    <p class="tarifa-precio">
                        <span>380</span> €
                    </p>

                    <p class="tarifa-unidad">
                        tarifa plana / mes
                    </p>

                    <p class="tarifa-descripcion">
                        Una opción para terapeutas y profesionales
                        habituales.
                    </p>

                    <ul class="tarifa-detalles">
                        <li>Modalidad mensual</li>
                        <li>Pensada para uso frecuente</li>
                    </ul>

                    <!-- Botón para preguntar por el plan mensual -->

                    <a
                        class="tarifa-boton"
                        href={enlacesWhatsapp.mensual}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Consultar por WhatsApp la tarifa de uso mensual (se abre en una pestaña nueva)"
                    >
                        Solicitar información
                        <span aria-hidden="true">↗</span>
                    </a>

                </article>

            </div>


            <!-- Nota informativa bajo las tarifas -->

            <p class="tarifas-aclaracion">
                ¿No sabes qué modalidad elegir? Escríbenos y te
                ayudaremos a consultar la opción adecuada para
                tu actividad.
            </p>

        </div>

    </section>



    <!-- =================================================
         SECCIÓN 3: SERVICIOS INCLUIDOS
         Aquí puedes editar las ventajas o añadir otras.
         Estas tarjetas no tienen precios: describen los
         servicios que se ofrecen en las modalidades.
         ================================================= -->

    <section
        class="incluido-seccion"
        aria-labelledby="incluido-titulo"
    >

        <div class="precios-contenedor">

            <header class="seccion-encabezado seccion-encabezado--compacto">

                <p class="precios-etiqueta">
                    SIN SORPRESAS NI COSTES OCULTOS
                </p>

                <h2 id="incluido-titulo">
                    Todo incluido en cada modalidad
                </h2>

                <p>
                    Un entorno preparado para que puedas
                    centrarte en tu trabajo.
                </p>

            </header>


            <!-- Cuadrícula de servicios y ventajas -->

            <div class="incluidos-grid">

                <!-- Servicio 1 -->

                <article class="incluido-item">

                    <span class="incluido-icono" aria-hidden="true">
                        ✦
                    </span>

                    <h3>Espacio tranquilo</h3>

                    <p>
                        Ambiente sereno y acústicamente protegido.
                    </p>

                </article>


                <!-- Servicio 2 -->

                <article class="incluido-item">

                    <span class="incluido-icono" aria-hidden="true">
                        ❋
                    </span>

                    <h3>Climatización</h3>

                    <p>
                        Control de temperatura en la cabina.
                    </p>

                </article>


                <!-- Servicio 3 -->

                <article class="incluido-item">

                    <span class="incluido-icono" aria-hidden="true">
                        ⌁
                    </span>

                    <h3>WiFi</h3>

                    <p>
                        Conexión para tu actividad y videoconsultas.
                    </p>

                </article>


                <!-- Servicio 4 -->

                <article class="incluido-item">

                    <span class="incluido-icono" aria-hidden="true">
                        ◎
                    </span>

                    <h3>Comunidad profesional</h3>

                    <p>
                        Un entorno que facilita la conexión entre
                        profesionales.
                    </p>

                </article>


                <!-- Servicio 5 -->

                <article class="incluido-item">

                    <span class="incluido-icono" aria-hidden="true">
                        ⌖
                    </span>

                    <h3>En Patraix, Valencia</h3>

                    <p>
                        Un espacio para desarrollar tu actividad
                        profesional.
                    </p>

                </article>

            </div>

        </div>

    </section>



    <!-- =================================================
         SECCIÓN 4: LLAMADA A LA ACCIÓN FINAL
         Invita a las personas a solicitar una visita
         o consultar las tarifas por WhatsApp.
         ================================================= -->

    <section
        class="visita-seccion"
        aria-labelledby="visita-titulo"
    >

        <div class="precios-contenedor">

            <div class="visita-panel">

                <p class="precios-etiqueta">
                    VEN A CONOCERNOS
                </p>

                <h2 id="visita-titulo">
                    Más que una cabina, una comunidad de bienestar.
                </h2>

                <p>
                    Conoce las instalaciones y consulta qué
                    modalidad se adapta mejor a tu práctica
                    profesional.
                </p>

                <!-- Botón final de contacto -->

                <a
                    class="boton boton-principal boton-visita"
                    href={enlacesWhatsapp.mensual}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Escribir por WhatsApp para concertar una visita (se abre en una pestaña nueva)"
                >
                    Consultar una visita ↗
                </a>

                <!-- Detalles adicionales -->

                <div class="visita-detalles" aria-label="Detalles del espacio">

                    <span>Sin compromiso</span>

                    <span>Atención personalizada</span>

                </div>

            </div>

        </div>

    </section>

</main>



<style>
    /* =====================================================
       VARIABLES GENERALES
       Cambia estos colores para modificar el diseño general.
       ===================================================== */

    .pagina-precios {
        --precios-verde: #68785d;
        --precios-verde-oscuro: #526348;
        --precios-verde-claro: #e7ede3;
        --precios-crema: #faf9f5;
        --precios-fondo: #f5f3ed;
        --precios-texto: #30352f;
        --precios-suave: #687169;
        --precios-borde: #e4e1d8;
        --precios-terracota: #805638;

        width: 100%;
        overflow: clip;
        background: var(--precios-fondo);
        color: var(--precios-texto);
    }

    /* Ancho máximo y centrado del contenido */

    .precios-contenedor {
        width: min(100% - 40px, 1280px);
        margin-inline: auto;
    }

    /* Etiquetas pequeñas en mayúsculas */

    .precios-etiqueta {
        margin: 0 0 16px;
        color: var(--precios-verde);
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.2em;
        line-height: 1.7;
        text-transform: uppercase;
    }



    /* =====================================================
       ESTILOS DE LA PRESENTACIÓN PRINCIPAL
       Controla el título, texto, botones e imagen.
       ===================================================== */

    .precios-hero {
        padding: clamp(44px, 7vw, 90px) 0;
        background: var(--precios-crema);
    }

    /* En móvil las columnas se apilan verticalmente */

    .hero-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        align-items: center;
        gap: 42px;
    }

    .hero-texto {
        min-width: 0;
    }

    .hero-sobretitulo {
        margin: 0;
        color: var(--precios-suave);
        font-family: Georgia, "Times New Roman", serif;
        font-size: clamp(18px, 2.2vw, 23px);
        letter-spacing: 0.06em;
    }

    .hero-texto h1 {
        max-width: 720px;
        margin: 4px 0 0;
        font-family: Georgia, "Times New Roman", serif;
        font-size: clamp(36px, 5.2vw, 62px);
        font-weight: 400;
        letter-spacing: -0.035em;
        line-height: 1.13;
        text-wrap: balance;
    }

    /* Palabras destacadas del título */

    .hero-texto h1 em {
        color: var(--precios-verde);
        font-weight: 400;
    }

    /* Separador decorativo */

    .hero-separador {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 126px;
        margin: 25px 0;
        color: var(--precios-verde);
    }

    .hero-separador span {
        height: 1px;
        flex: 1;
        background: var(--precios-borde);
    }

    .hero-separador b {
        font-size: 13px;
        font-weight: 400;
    }

    .hero-descripcion {
        max-width: 610px;
        margin: 0;
        color: var(--precios-suave);
        font-size: clamp(15px, 1.6vw, 17px);
        line-height: 1.85;
    }

    /* Botones situados bajo la presentación */

    .hero-acciones {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        margin-top: 28px;
    }

    .boton {
        display: inline-flex;
        min-height: 48px;
        align-items: center;
        justify-content: center;
        padding: 13px 21px;
        border: 1px solid transparent;
        border-radius: 8px;
        font-size: 13px;
        font-weight: 700;
        line-height: 1.4;
        text-align: center;
        text-decoration: none;
        transition:
            background-color 180ms ease,
            color 180ms ease,
            transform 180ms ease;
    }

    .boton-principal {
        background: var(--precios-verde);
        color: #fff;
    }

    .boton-principal:hover {
        background: var(--precios-verde-oscuro);
    }

    .boton-secundario {
        border-color: var(--precios-borde);
        background: #fff;
        color: var(--precios-verde-oscuro);
    }

    .boton-secundario:hover {
        background: var(--precios-verde-claro);
    }

    /* Imagen principal y etiqueta superpuesta */

    .hero-imagen-wrap {
        position: relative;
        min-width: 0;
        padding-bottom: 24px;
    }

    .hero-imagen {
        display: block;
        width: 100%;
        aspect-ratio: 4 / 3;
        border-radius: 18px;
        background: var(--precios-verde-claro);
        object-fit: cover;
        object-position: center;
    }

    .hero-sello {
        position: absolute;
        right: 12px;
        bottom: 0;
        width: min(82%, 300px);
        padding: 17px 20px;
        border: 1px solid rgb(255 255 255 / 70%);
        border-radius: 13px;
        background: rgb(231 237 227 / 96%);
        box-shadow: 0 8px 22px rgb(48 53 47 / 8%);
    }

    .sello-titulo,
    .sello-texto {
        display: block;
    }

    .sello-titulo {
        color: var(--precios-verde-oscuro);
        font-family: Georgia, "Times New Roman", serif;
        font-size: 18px;
    }

    .sello-texto {
        margin-top: 5px;
        color: var(--precios-texto);
        font-size: 12px;
        line-height: 1.6;
    }



    /* =====================================================
       TÍTULOS DE LAS SECCIONES
       Controla el aspecto de los encabezados principales.
       ===================================================== */

    .seccion-encabezado {
        max-width: 760px;
        margin: 0 auto 40px;
        text-align: center;
    }

    .seccion-encabezado .precios-etiqueta {
        margin-bottom: 12px;
    }

    .seccion-encabezado h2,
    .visita-panel h2 {
        margin: 0;
        font-family: Georgia, "Times New Roman", serif;
        font-size: clamp(29px, 4vw, 43px);
        font-weight: 400;
        letter-spacing: -0.025em;
        line-height: 1.2;
        text-wrap: balance;
    }

    .seccion-encabezado > p:last-child {
        margin: 14px 0 0;
        color: var(--precios-suave);
        font-size: 14px;
        line-height: 1.8;
    }


    /* ==============================================
       SECCIÓN DE TARIFAS
       Controla las cuatro tarjetas de precios.
       ============================================== */

    .tarifas-seccion {
        padding: clamp(52px, 7vw, 88px) 0;
        scroll-margin-top: 100px;
    }

    .tarifas-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        align-items: stretch;
        gap: 24px;
    }

    .tarifa-card {
        position: relative;
        display: flex;
        min-width: 0;
        flex-direction: column;
        align-items: center;
        padding: 30px 24px 24px;
        border: 1px solid var(--precios-borde);
        border-radius: 20px;
        text-align: center;
        transition:
            transform 220ms ease,
            box-shadow 220ms ease;
    }

    .tarifa-card--verde {
        background: #e8eee4;
    }

    .tarifa-card--crema {
        background: #f0ece4;
    }

    .tarifa-card--destacada {
        background: #eee7dc;
    }

    /* Icono de cada modalidad */

    .tarifa-icono {
        display: grid;
        width: 56px;
        height: 56px;
        flex: 0 0 auto;
        place-items: center;
        margin-bottom: 21px;
        border-radius: 50%;
        background: #fff;
        color: var(--precios-verde);
    }

    .tarifa-icono svg {
        width: 27px;
        height: 27px;
    }

    .tarifa-card--crema .tarifa-icono,
    .tarifa-card--destacada .tarifa-icono {
        color: var(--precios-terracota);
    }

    .tarifa-categoria {
        margin: 0 0 8px;
        color: var(--precios-verde-oscuro);
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.15em;
        line-height: 1.6;
    }

    .tarifa-card--crema .tarifa-categoria,
    .tarifa-card--destacada .tarifa-categoria {
        color: var(--precios-terracota);
    }

    .tarifa-card h3 {
        margin: 0;
        font-family: Georgia, "Times New Roman", serif;
        font-size: 23px;
        font-weight: 400;
        line-height: 1.35;
    }

    /* Importe principal */

    .tarifa-precio {
        display: flex;
        align-items: baseline;
        justify-content: center;
        gap: 6px;
        width: 100%;
        margin: 20px 0 0;
        padding: 14px 12px;
        border-radius: 999px;
        background: #fff;
        color: var(--precios-texto);
        font-size: 17px;
    }

    .tarifa-precio span {
        font-size: clamp(31px, 3vw, 39px);
        font-weight: 700;
        letter-spacing: -0.045em;
        line-height: 1;
    }

    .tarifa-unidad {
        margin: 7px 0 0;
        color: var(--precios-verde-oscuro);
        font-size: 12px;
        font-weight: 700;
    }

    .tarifa-card--crema .tarifa-unidad,
    .tarifa-card--destacada .tarifa-unidad {
        color: var(--precios-terracota);
    }

    .tarifa-descripcion {
        min-height: 64px;
        margin: 20px 0 0;
        color: #555f56;
        font-size: 13px;
        line-height: 1.75;
    }

    /* Características de cada plan */

    .tarifa-detalles {
        display: grid;
        gap: 9px;
        width: 100%;
        margin: 21px 0 26px;
        padding: 0;
        list-style: none;
        text-align: left;
    }

    .tarifa-detalles li {
        position: relative;
        padding-left: 23px;
        color: #4f594f;
        font-size: 12px;
        line-height: 1.6;
    }

    .tarifa-detalles li::before {
        position: absolute;
        top: 0;
        left: 0;
        color: var(--precios-verde);
        content: "✓";
        font-weight: 700;
    }

    .tarifa-card--crema .tarifa-detalles li::before,
    .tarifa-card--destacada .tarifa-detalles li::before {
        color: var(--precios-terracota);
    }

    /* Botón de consulta */

    .tarifa-boton {
        display: inline-flex;
        width: 100%;
        min-height: 48px;
        align-items: center;
        justify-content: center;
        gap: 10px;
        margin-top: auto;
        padding: 12px 15px;
        border: 1px solid var(--precios-verde);
        border-radius: 999px;
        background: var(--precios-verde);
        color: #fff;
        font-size: 11px;
        font-weight: 700;
        line-height: 1.5;
        text-decoration: none;
        transition: background-color 180ms ease;
    }

    .tarifa-boton:hover {
        background: var(--precios-verde-oscuro);
    }

    .tarifa-card--crema .tarifa-boton,
    .tarifa-card--destacada .tarifa-boton {
        border-color: var(--precios-terracota);
        background: var(--precios-terracota);
    }

    .tarifa-card--crema .tarifa-boton:hover,
    .tarifa-card--destacada .tarifa-boton:hover {
        background: #633f25;
    }

    /* Distintivo del plan mensual */

    .tarifa-insignia {
        position: absolute;
        top: -12px;
        left: 50%;
        max-width: calc(100% - 24px);
        padding: 6px 14px;
        transform: translateX(-50%);
        border-radius: 999px;
        background: var(--precios-terracota);
        color: #fff;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.1em;
        white-space: nowrap;
    }

    .tarifas-aclaracion {
        max-width: 780px;
        margin: 30px auto 0;
        color: var(--precios-suave);
        font-size: 13px;
        line-height: 1.8;
        text-align: center;
    }


    /* ==============================================
       SECCIÓN DE SERVICIOS INCLUIDOS
       ============================================== */

    .incluido-seccion {
        padding: clamp(48px, 7vw, 78px) 0;
        background: var(--precios-crema);
    }

    .seccion-encabezado--compacto {
        margin-bottom: 34px;
    }

    .incluidos-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
    }

    .incluido-item {
        min-width: 0;
        padding: 20px 14px;
        border: 1px solid var(--precios-borde);
        border-radius: 14px;
        background: #fff;
        text-align: center;
    }

    .incluido-icono {
        display: grid;
        width: 44px;
        height: 44px;
        place-items: center;
        margin: 0 auto 13px;
        border-radius: 50%;
        background: var(--precios-verde-claro);
        color: var(--precios-verde-oscuro);
        font-size: 22px;
    }

    .incluido-item h3 {
        margin: 0;
        color: var(--precios-verde-oscuro);
        font-size: 12px;
        font-weight: 700;
        line-height: 1.6;
    }

    .incluido-item p {
        margin: 8px 0 0;
        color: var(--precios-suave);
        font-size: 12px;
        line-height: 1.7;
    }


    /* ==============================================
       SECCIÓN FINAL DE CONTACTO
       ============================================== */

    .visita-seccion {
        padding: clamp(44px, 7vw, 80px) 0;
        background: var(--precios-fondo);
    }

    .visita-panel {
        padding: clamp(30px, 6vw, 68px) clamp(22px, 6vw, 80px);
        border: 1px solid #dfe7da;
        border-radius: 24px;
        background: var(--precios-verde-claro);
        text-align: center;
    }

    .visita-panel h2 {
        max-width: 780px;
        margin: 0 auto;
        color: var(--precios-verde-oscuro);
        font-family: Georgia, "Times New Roman", serif;
        font-size: clamp(29px, 4vw, 43px);
        font-weight: 400;
        line-height: 1.2;
        text-wrap: balance;
    }

    .visita-panel > p:not(.precios-etiqueta) {
        max-width: 620px;
        margin: 18px auto 0;
        color: #566254;
        font-size: 14px;
        line-height: 1.85;
    }

    .boton-visita {
        margin-top: 25px;
    }

    .visita-detalles {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 10px 24px;
        margin-top: 25px;
        color: #526348;
        font-size: 11px;
        line-height: 1.6;
    }

    .visita-detalles span::before {
        margin-right: 7px;
        content: "✓";
        font-weight: 700;
    }


    /* ==============================================
       ACCESIBILIDAD
       Indicador de foco para navegación con teclado.
       ============================================== */

    .pagina-precios a:focus-visible {
        outline: 3px solid #9b704d;
        outline-offset: 4px;
    }


    /* ==============================================
       ANIMACIONES EN ORDENADORES
       Se activan cuando hay ratón; no en pantallas táctiles.
       ============================================== */

    @media (hover: hover) and (pointer: fine) and (min-width: 900px) {
        .tarifa-card {
            transition:
                transform 220ms ease,
                box-shadow 220ms ease;
        }

        .tarifa-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 14px 32px rgb(48 53 47 / 8%);
        }
    }


    /* ==============================================
       TABLETAS
       Dos columnas de precios y tres de servicios.
       ============================================== */

    @media (min-width: 620px) {
        .precios-contenedor {
            width: min(100% - 56px, 1280px);
        }

        .tarifas-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px;
        }

        .incluidos-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 16px;
        }
    }


    /* ==============================================
       ORDENADORES
       Cuatro tarifas y cinco servicios en una fila.
       ============================================== */

    @media (min-width: 1020px) {
        .precios-contenedor {
            width: min(100% - 96px, 1280px);
        }

        .hero-grid {
            grid-template-columns: minmax(0, 1fr) minmax(380px, 0.9fr);
            gap: clamp(40px, 6vw, 88px);
        }

        .tarifas-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 20px;
        }

        .tarifa-card {
            padding: 30px 19px 22px;
        }

        .tarifa-descripcion {
            min-height: 80px;
        }

        .incluidos-grid {
            grid-template-columns: repeat(5, minmax(0, 1fr));
            gap: 15px;
        }

        .incluido-item {
            padding: 22px 16px;
        }
    }


    /* ==============================================
       MÓVILES
       Una columna para facilitar la lectura y los toques.
       ============================================== */

    @media (max-width: 619px) {
        .precios-contenedor {
            width: calc(100% - 36px);
        }

        .hero-grid {
            gap: 32px;
        }

        .hero-acciones {
            align-items: stretch;
            flex-direction: column;
        }

        .hero-acciones .boton {
            width: 100%;
        }

        .hero-sello {
            right: 8px;
            width: min(86%, 270px);
            padding: 13px 15px;
        }

        .seccion-encabezado {
            margin-bottom: 31px;
        }

        .tarifas-grid {
            gap: 26px;
        }

        .tarifa-card {
            padding: 30px 24px 24px;
        }

        .tarifa-descripcion {
            min-height: 0;
        }

        .incluidos-grid {
            grid-template-columns: 1fr;
            gap: 12px;
        }

        .incluido-item {
            padding: 19px 17px;
        }
        
        .pagina-precios p:not(.precios-etiqueta):not(.tarifa-categoria) {
            font-size: 16px !important;
            line-height: 1.7 !important;
        }

        .pagina-precios .tarifa-detalles li {
            font-size: 15px !important;
            line-height: 1.7 !important;
        }
        }

    /* ==============================================
       MOVIMIENTO REDUCIDO
       Respeta la preferencia de accesibilidad del usuario.
       ============================================== */

    @media (prefers-reduced-motion: reduce) {
        @media (prefers-reduced-motion: reduce) {
    :global(html) {
        scroll-behavior: auto;
    }

    .pagina-precios *,
    .pagina-precios *::before,
    .pagina-precios *::after {
        animation: none !important;
        scroll-behavior: auto !important;
        transition: none !important;
    }
}
}

    :global(html) {
    scroll-behavior: smooth;
}

/* =====================================================
   AJUSTE DE TAMAÑOS DE LETRA SOLO PARA PC (≥1020px)
   ===================================================== */
@media (min-width: 1020px) {

    /* Etiquetas pequeñas en mayúsculas */
    .precios-etiqueta {
        font-size: 13px;
    }

    /* Hero */
    .hero-descripcion {
        font-size: 19px;
    }

    .boton {
        font-size: 15px;
    }

    .sello-titulo {
        font-size: 20px;
    }

    .sello-texto {
        font-size: 14px;
    }

    /* Encabezados de sección */
    .seccion-encabezado > p:last-child {
        font-size: 17px;
    }

    /* Tarjetas de tarifas */
    .tarifa-categoria {
        font-size: 12px;
    }

    .tarifa-card h3 {
        font-size: 25px;
    }

    .tarifa-precio {
        font-size: 19px;
    }

    .tarifa-unidad {
        font-size: 14px;
    }

    .tarifa-descripcion {
        font-size: 15px;
    }

    .tarifa-detalles li {
        font-size: 15px;
    }

    .tarifa-boton {
        font-size: 13px;
    }

    .tarifa-insignia {
        font-size: 12px;
    }

    .tarifas-aclaracion {
        font-size: 16px;
    }

    /* Servicios incluidos */
    .incluido-item h3 {
        font-size: 15px;
    }

    .incluido-item p {
        font-size: 14px;
    }

    /* Sección final */
    .visita-panel > p:not(.precios-etiqueta) {
        font-size: 17px;
    }

    .visita-detalles {
        font-size: 14px;
    }
}

</style>