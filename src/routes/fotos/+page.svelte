<script lang="ts">
    // =====================================================
    // CONFIGURACIÓN DE LA PÁGINA
    // IMPORTANTE: cambia TUDOMINIO por tu dominio real.
    // =====================================================
    const sitio = 'https://www.TUDOMINIO.com';
    const urlPagina = `${sitio}/fotos`;
    const imagenCompartir = `${sitio}/imagenes/local.webp`;

    const titulo = 'Fotos del coworking | BienEstar Patraix, Valencia';
    const descripcion =
        'Descubre el coworking de bienestar BienEstar Patraix en Valencia: cabinas terapéuticas, salas de consulta y reuniones, y rincones de relajación.';

    // =====================================================
    // LISTA DE FOTOGRAFÍAS
    // Para añadir una foto, copia un bloque { ... } y cambia
    // sus datos. Las rutas corresponden a static/imagenes.
    // formato: 'ancha' | 'vertical' | 'normal'
    // =====================================================
    type Foto = {
        src: string;
        alt: string;
        titulo: string;
        texto: string;
        ancho: number;
        alto: number;
        formato: 'ancha' | 'vertical' | 'normal';
    };

    const fotos: Foto[] = [
        {
            src: '/imagenes/local.webp',
            alt: 'Fachada del coworking temático BienEstar en Patraix, Valencia, con el logotipo de la flor rosa sobre la entrada.',
            titulo: 'Un espacio que acoge',
            texto: 'Nuestro local en el barrio de Patraix, con entrada a pie de calle y una fachada luminosa que te da la bienvenida.',
            ancho: 1381,
            alto: 1025,
            formato: 'ancha'
        },
        {
            src: '/imagenes/entrada.webp',
            alt: 'Pasillo interior con suelo de madera, mesa auxiliar con plantas y copas de cristal, y puerta de madera al fondo.',
            titulo: 'Cada detalle cuenta',
            texto: 'Un pasillo cuidado y decorado con plantas que conecta las distintas estancias.',
            ancho: 811,
            alto: 959,
            formato: 'vertical'
        },
        {
            src: '/imagenes/sala.webp',
            alt: 'Zona de recepción con sofá verde, escritorio con portátil, biombo japonés y las puertas numeradas de las cabinas.',
            titulo: 'Recepción y sala de espera',
            texto: 'Un espacio cálido y abierto donde esperar con comodidad antes de cada sesión.',
            ancho: 1535,
            alto: 1025,
            formato: 'normal'
        },
        {
            src: '/imagenes/imagen%201_11zon.webp',
            alt: 'Cabina con camilla negra de masaje, estantería de madera con productos y ducha con mampara de cristal.',
            titulo: 'Cabina con ducha',
            texto: 'Cabina equipada con camilla, almacenaje y ducha propia para mayor comodidad.',
            ancho: 1535,
            alto: 1025,
            formato: 'normal'
        },
        {
            src: '/imagenes/D83145B9-3F6C-451A-AE2B-49307977745E.webp',
            alt: 'Sala de trabajo con pantalla de televisión, pizarra blanca, mueble con impresora y mesa blanca con sillas negras.',
            titulo: 'Un entorno profesional',
            texto: 'Sala equipada con pantalla, pizarra e impresora para presentaciones, reuniones y consultas.',
            ancho: 1535,
            alto: 1025,
            formato: 'normal'
        },
        {
            src: '/imagenes/imagen%202_11zon.webp',
            alt: 'Sala con mesa de cristal, seis sillas negras con patas de madera y un cuadro decorativo en la pared.',
            titulo: 'Sala para reuniones y talleres',
            texto: 'Una sala luminosa para seis personas, ideal para reuniones, talleres y formaciones.',
            ancho: 1025,
            alto: 1535,
            formato: 'vertical'
        },
        {
            src: '/imagenes/camilla.webp',
            alt: 'Cabina con camilla negra, cojín rosa, taburete, lavabo y un espejo con marco de azulejos.',
            titulo: 'Cabina terapéutica',
            texto: 'Una cabina con lavabo y camilla, preparada para tratamientos y sesiones individuales.',
            ancho: 1025,
            alto: 1535,
            formato: 'vertical'
        },
        {
            src: '/imagenes/alfombra.webp',
            alt: 'Estancia de relajación con alfombra acolchonada, cojín, lámpara de sal y figuras de Buda en la pared.',
            titulo: 'Rincón de relajación',
            texto: 'Alfombra acolchonada, luz suave y velas para meditar, estirar o descansar.',
            ancho: 1025,
            alto: 1535,
            formato: 'vertical'
        }
    ];

    // =====================================================
    // DATOS ESTRUCTURADOS PARA GOOGLE (JSON-LD)
    // El reemplazo de "<" evita que el contenido pueda
    // cerrar la etiqueta <script> (seguridad).
    // =====================================================
    const datosEstructurados = {
        '@context': 'https://schema.org',
        '@type': 'ImageGallery',
        name: 'Fotos de las instalaciones de BienEstar Patraix',
        url: urlPagina,
        inLanguage: 'es-ES',
        about: {
            '@type': 'LocalBusiness',
            name: 'BienEstar Patraix',
            address: {
                '@type': 'PostalAddres',
                addressLocality: 'Valencia',
                addressCountry: 'ES'
            }
        },
        image: fotos.map((foto) => ({
            '@type': 'ImageObject',
            contentUrl: `${sitio}${foto.src}`,
            name: foto.titulo,
            description: foto.alt
        }))
    };

    const jsonLd = JSON.stringify(datosEstructurados).replace(/</g, '\\u003c');
</script>

<svelte:head>
    <!-- SEO: título, descripción y URL canónica -->
    <title>{titulo}</title>
    <meta name="description" content={descripcion} />
    <link rel="canonical" href={urlPagina} />

    <!-- Metadatos para compartir en redes (WhatsApp, Facebook, etc.) -->
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="BienEstar Patraix" />
    <meta property="og:locale" content="es_ES" />
    <meta property="og:title" content="Galería de fotos | BienEstar Patraix" />
    <meta
        property="og:description"
        content="Explora las instalaciones y los espacios de bienestar de BienEstar Patraix en Valencia."
    />
    <meta property="og:url" content={urlPagina} />
    <meta property="og:image" content={imagenCompartir} />
    <meta
        property="og:image:alt"
        content="Fachada del coworking BienEstar en Patraix, Valencia."
    />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Galería de fotos | BienEstar Patraix" />
    <meta name="twitter:image" content={imagenCompartir} />

    <!-- Datos estructurados -->
    {@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<!-- =====================================================
     PÁGINA DE FOTOGRAFÍAS
     Edita los textos de esta sección para cambiar la
     presentación de la galería.
     El encabezado y el pie de página son globales.
     ===================================================== -->
<main class="pagina-fotos">

    <!-- ===== INTRODUCCIÓN ===== -->
    <section class="fotos-intro" aria-labelledby="titulo-fotos">
        <div class="fotos-contenedor fotos-intro-contenido">

            <p class="fotos-etiqueta">
                INSTALACIONES · PATRAIX
            </p>

            <h1 id="titulo-fotos">
                Espacios y atmósfera
            </h1>

            <p class="fotos-descripcion">
                Un recorrido visual por las salas de consulta,
                cabinas terapéuticas y rincones de cuidado de
                BienEstar Patraix, en Valencia.
            </p>

            <div class="fotos-separador" aria-hidden="true">
                <span></span>
                <span class="fotos-separador-icono">✦</span>
                <span></span>
            </div>

        </div>
    </section>


    <!-- ===== GALERÍA ===== -->
    <section
        class="galeria-seccion"
        aria-labelledby="titulo-galeria"
    >
        <div class="fotos-contenedor">

            <div class="galeria-encabezado">
                <h2 id="titulo-galeria">Conoce nuestros espacios</h2>

                <p>
                    Cada rincón está pensado para ofrecer un
                    ambiente tranquilo y acogedor.
                </p>
            </div>

            <div class="galeria-grid">
                {#each fotos as foto, i (foto.src)}
                    <figure class="foto-card foto-card--{foto.formato}">
                        <div class="foto-marco foto-marco--{foto.formato}">
                            <img
                                src={foto.src}
                                alt={foto.alt}
                                width={foto.ancho}
                                height={foto.alto}
                                loading={i === 0 ? 'eager' : 'lazy'}
                                fetchpriority={i === 0 ? 'high' : undefined}
                                decoding="async"
                            />
                        </div>

                        <figcaption>
                            <span class="foto-numero">
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <span class="foto-titulo">{foto.titulo}</span>
                            <span class="foto-texto">{foto.texto}</span>
                        </figcaption>
                    </figure>
                {/each}
            </div>

            <!-- Nota informativa editable -->
            <p class="galeria-nota">
                ¿Quieres conocer el espacio en persona?
                Ponte en contacto con nosotros para obtener más información.
            </p>

        </div>
    </section>

</main>

<style>
    /* =====================================================
       CONFIGURACIÓN GENERAL
       Aquí puedes cambiar los colores principales.
       ===================================================== */

    .pagina-fotos {
        --fotos-verde: #006953;
        --fotos-verde-oscuro: #004f40;
        --fotos-verde-claro: #e4eee7;
        --fotos-fondo: #f5f3ed;
        --fotos-crema: #faf9f5;
        --fotos-texto: #30352f;
        --fotos-texto-suave: #5c655d;
        --fotos-borde: #e6e2d9;

        width: 100%;
        overflow: hidden; /* Alternativa para navegadores antiguos. */
        overflow: clip;
        background: var(--fotos-fondo);
        color: var(--fotos-texto);
    }

    .fotos-contenedor {
        width: min(100% - 40px, 1280px);
        margin-inline: auto;
    }


    /* =====================================================
       INTRODUCCIÓN
       ===================================================== */

    .fotos-intro {
        padding: clamp(64px, 9vw, 112px) 0 66px;
        background: var(--fotos-crema);
        text-align: center;
    }

    .fotos-intro-contenido {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .fotos-etiqueta {
        margin: 0 0 20px;
        color: var(--fotos-verde);
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.25em;
        line-height: 1.6;
        text-transform: uppercase;
    }

    .fotos-intro h1 {
        max-width: 850px;
        margin: 0;
        font-family: "Noto Serif", Georgia, serif;
        font-size: clamp(36px, 5.6vw, 62px);
        font-weight: 400;
        letter-spacing: -0.035em;
        line-height: 1.14;
        text-wrap: balance;
    }

    .fotos-descripcion {
        max-width: 680px;
        margin: 24px 0 0;
        color: var(--fotos-texto-suave);
        font-size: clamp(15px, 1.7vw, 18px);
        line-height: 1.85;
        text-wrap: pretty;
    }

    .fotos-separador {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 14px;
        width: min(180px, 45%);
        margin-top: 30px;
        color: var(--fotos-verde);
    }

    .fotos-separador span:not(.fotos-separador-icono) {
        width: 100%;
        height: 1px;
        background: var(--fotos-borde);
    }

    .fotos-separador-icono {
        font-size: 16px;
    }


    /* =====================================================
       GALERÍA Y ENCABEZADO
       ===================================================== */

    .galeria-seccion {
        padding: clamp(48px, 7vw, 88px) 0;
        background: var(--fotos-fondo);
    }

    .galeria-encabezado {
        margin-bottom: 36px;
    }

    .galeria-encabezado h2 {
        margin: 0;
        font-family: "Noto Serif", Georgia, serif;
        font-size: clamp(27px, 3.5vw, 37px);
        font-weight: 400;
        line-height: 1.3;
        text-wrap: balance;
    }

    .galeria-encabezado p {
        max-width: 650px;
        margin: 12px 0 0;
        color: var(--fotos-texto-suave);
        font-size: 15px;
        line-height: 1.8;
    }


    /* =====================================================
       CUADRÍCULA EDITORIAL
       PC: 3 columnas.
       Tableta: 2 columnas.
       Móvil: 1 columna.
       ===================================================== */

    .galeria-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        align-items: start;
        gap: 34px 28px;
    }

    .foto-card {
        min-width: 0;
        margin: 0;
    }

    /* El marco oculta el sobrante cuando la foto aumenta. */
    .foto-marco {
        position: relative;
        width: 100%;
        aspect-ratio: 4 / 3;
        overflow: hidden;
        border-radius: 14px;
        background: #e9e7df;
        isolation: isolate;
    }

    .foto-marco--ancha {
        aspect-ratio: 16 / 10;
    }

    .foto-marco--vertical {
        aspect-ratio: 3 / 4;
    }

    /* Imágenes adaptables sin deformación. */
    .foto-marco img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        transform: scale(1);
        transition: transform 500ms cubic-bezier(0.2, 0.7, 0.25, 1);
    }


    /* =====================================================
       ANIMACIÓN HOVER PARA PC
       1.06 = 6 % más grande.
       1.10 = 10 % más grande.
       ===================================================== */

    @media (hover: hover) and (pointer: fine) and (min-width: 1000px) {
        .foto-card {
            transition: transform 350ms ease;
        }

        .foto-card:hover .foto-marco img {
            transform: scale(1.07);
        }

        .foto-card:hover {
            transform: translateY(-3px);
        }
    }


    /* =====================================================
       TEXTO BAJO CADA FOTO
       Fila 1: número y título. Fila 2: descripción.
       ===================================================== */

    .foto-card figcaption {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: baseline;
        column-gap: 13px;
        row-gap: 6px;
        padding: 15px 2px 0;
    }

    .foto-numero {
        color: var(--fotos-verde);
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.1em;
    }

    .foto-titulo {
        color: var(--fotos-texto);
        font-family: "Noto Serif", Georgia, serif;
        font-size: 16px;
        font-weight: 400;
        line-height: 1.5;
    }

    .foto-texto {
        grid-column: 2;
        color: var(--fotos-texto-suave);
        font-size: 14px;
        line-height: 1.6;
        text-wrap: pretty;
    }


    /* =====================================================
       NOTA FINAL DE LA GALERÍA
       ===================================================== */

    .galeria-nota {
        margin: 54px 0 0;
        padding: 26px 20px;
        border: 1px solid var(--fotos-borde);
        border-radius: 12px;
        background: rgb(255 255 255 / 60%);
        color: var(--fotos-texto-suave);
        font-size: 14px;
        line-height: 1.8;
        text-align: center;
    }


    /* =====================================================
       TABLETAS
       ===================================================== */

    @media (min-width: 600px) {
        .fotos-contenedor {
            width: min(100% - 48px, 1280px);
        }

        .galeria-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 30px 22px;
        }

        .foto-card--ancha {
            grid-column: span 2;
        }
    }


    /* =====================================================
       ORDENADORES
       ===================================================== */

    @media (min-width: 1000px) {
        .fotos-contenedor {
            width: min(100% - 96px, 1280px);
        }

        .galeria-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 38px 28px;
        }
    }


    /* =====================================================
       MÓVILES
       ===================================================== */

    @media (max-width: 599px) {
        .fotos-contenedor {
            width: calc(100% - 36px);
        }

        .fotos-intro {
            padding-block: 58px 48px;
        }

        .fotos-descripcion {
            margin-top: 18px;
        }

        .galeria-encabezado {
            margin-bottom: 25px;
        }

        .galeria-grid {
            gap: 28px;
        }

        .foto-marco,
        .foto-marco--ancha {
            aspect-ratio: 4 / 3;
        }

        /* Las verticales conservan su forma para no perder contenido. */
        .foto-marco--vertical {
            aspect-ratio: 4 / 5;
        }

        .foto-card figcaption {
            padding-top: 12px;
        }

        .foto-titulo {
            font-size: 15px;
        }

        .galeria-nota {
            margin-top: 38px;
            padding: 20px 16px;
        }
    }


    /* =====================================================
       ACCESIBILIDAD
       Evita animaciones si el usuario ha elegido reducir
       el movimiento en su dispositivo.
       ===================================================== */

    @media (prefers-reduced-motion: reduce) {
        .foto-marco img,
        .foto-card {
            transition: none;
        }

        .foto-card:hover,
        .foto-card:hover .foto-marco img {
            transform: none;
        }
    }
</style>