
<script lang="ts">
    // =====================================================
    // BLOG PÚBLICO — BIENESTAR PATRAIX
    // La información procede de la colección "blog".
    // No se crean ni modifican artículos desde esta página.
    // =====================================================

    import { onMount } from 'svelte';
    import {
        collection,
        getDocs,
        limit,
        query,
        where
    } from 'firebase/firestore';
    import { getFirebaseClient } from '$lib/firebase/client';

    // Estructura de los artículos que utiliza el administrador.
    type Articulo = {
        id: string;
        titulo: string;
        slug: string;
        resumen: string;
        contenido: string;
        categoria: string;
        imagenUrl: string;
        createdAt?: unknown;
        updatedAt?: unknown;
        published: boolean;
    };

    // Estados de la página.
    let articulos = $state<Articulo[]>([]);
    let cargando = $state(true);
    let errorCarga = $state(false);
    let busqueda = $state('');
    let categoriaActiva = $state('Todas');

    // Convierte los valores de Firestore en texto seguro para la interfaz.
    function texto(valor: unknown): string {
        return typeof valor === 'string' ? valor.trim() : '';
    }

    // Convierte fechas de Firestore en milisegundos para ordenarlas.
    function fechaEnMilisegundos(fecha: unknown): number {
        if (!fecha) return 0;

        if (fecha instanceof Date) {
            return fecha.getTime();
        }

        if (typeof fecha === 'string' || typeof fecha === 'number') {
            const tiempo = new Date(fecha).getTime();
            return Number.isFinite(tiempo) ? tiempo : 0;
        }

        if (typeof fecha === 'object') {
            const valor = fecha as {
                toMillis?: () => number;
                toDate?: () => Date;
            };

            if (typeof valor.toMillis === 'function') {
                return valor.toMillis();
            }

            if (typeof valor.toDate === 'function') {
                return valor.toDate().getTime();
            }
        }

        return 0;
    }

    // Presenta una fecha con el formato habitual en español.
    function formatearFecha(fecha: unknown): string {
        const tiempo = fechaEnMilisegundos(fecha);

        if (!tiempo) return '';

        return new Intl.DateTimeFormat('es-ES', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }).format(new Date(tiempo));
    }

    // Categorías reales encontradas en los artículos publicados.
    let categorias = $derived.by(() => {
        const unicas = new Set<string>();

        for (const articulo of articulos) {
            if (articulo.categoria) {
                unicas.add(articulo.categoria);
            }
        }

        return ['Todas', ...unicas];
    });

    // La búsqueda trabaja con el título, el resumen y la categoría.
    let articulosFiltrados = $derived.by(() => {
        const termino = busqueda.trim().toLocaleLowerCase('es');

        return articulos.filter((articulo) => {
            const coincideCategoria =
                categoriaActiva === 'Todas' ||
                articulo.categoria === categoriaActiva;

            const textoBusqueda = [
                articulo.titulo,
                articulo.resumen,
                articulo.categoria
            ].join(' ').toLocaleLowerCase('es');

            return coincideCategoria && textoBusqueda.includes(termino);
        });
    });

    // Lee únicamente documentos publicados.
    // Límite inicial: 100 artículos; puede ampliarse si el blog crece.
    onMount(() => {
        let cancelado = false;

        async function cargarArticulos() {
            try {
                const { db } = getFirebaseClient();

                const consulta = query(
                    collection(db, 'blog'),
                    where('published', '==', true),
                    limit(100)
                );

                const resultado = await getDocs(consulta);

                if (cancelado) return;

                articulos = resultado.docs
                    .map((documento) => {
                        const dato = documento.data();

                        return {
                            id: documento.id,
                            titulo: texto(dato.titulo),
                            slug: texto(dato.slug) || documento.id,
                            resumen: texto(dato.resumen),
                            contenido: texto(dato.contenido),
                            categoria: texto(dato.categoria),
                            imagenUrl: texto(dato.imagenUrl),
                            createdAt: dato.createdAt,
                            updatedAt: dato.updatedAt,
                            published: dato.published === true
                        };
                    })
                    .filter((articulo) => articulo.published && articulo.titulo)
                    .sort((a, b) =>
                        fechaEnMilisegundos(b.createdAt) -
                        fechaEnMilisegundos(a.createdAt)
                    );

            } catch (error) {
                console.error('No se pudieron cargar los artículos:', error);

                if (!cancelado) {
                    errorCarga = true;
                }
            } finally {
                if (!cancelado) {
                    cargando = false;
                }
            }
        }

        void cargarArticulos();

        return () => {
            cancelado = true;
        };
    });
</script>

<svelte:head>
    <!-- SEO: metadatos propios del listado del blog -->
    <title>Blog de bienestar y desarrollo profesional | BienEstar Patraix</title>

    <meta
        name="description"
        content="Descubre artículos sobre bienestar, salud emocional, terapias y desarrollo profesional en BienEstar Patraix, Valencia."
    />

    <meta name="robots" content="index, follow" />
    <meta property="og:type" content="website" />
    <meta
        property="og:title"
        content="Blog de BienEstar Patraix"
    />
    <meta
        property="og:description"
        content="Ideas y artículos sobre bienestar, terapias y desarrollo profesional en Valencia."
    />
</svelte:head>


<!-- =====================================================
     PRESENTACIÓN
     Edita aquí el título y el texto introductorio.
     ===================================================== -->

<main class="pagina-blog">
    <section class="blog-intro" aria-labelledby="blog-titulo">
        <div class="blog-contenedor blog-intro-contenido">
            <p class="blog-etiqueta">BLOG · BIENESTAR Y DESARROLLO PERSONAL</p>

            <h1 id="blog-titulo">
                Ideas para cuidar de ti y hacer crecer tu práctica profesional
            </h1>

            <p class="blog-intro-texto">
                Un espacio para descubrir conocimientos, reflexiones
                y recursos relacionados con el bienestar, las terapias
                y el desarrollo profesional.
            </p>

            <div class="blog-adorno" aria-hidden="true">✦</div>
        </div>
    </section>


    <!-- =====================================================
         LISTADO Y FILTROS
         Las tarjetas se generan a partir de Firestore.
         ===================================================== -->

    <section class="blog-listado" aria-labelledby="articulos-titulo">
        <div class="blog-contenedor">
            <header class="blog-listado-encabezado">
                <div>
                    <p class="blog-etiqueta">LECTURAS PARA TI</p>
                    <h2 id="articulos-titulo">Nuestros artículos</h2>
                </div>

                {#if !cargando && !errorCarga}
                    <p class="blog-contador">
                        {articulosFiltrados.length}
                        {articulosFiltrados.length === 1 ? 'artículo' : 'artículos'}
                    </p>
                {/if}
            </header>


            <!-- Buscador accesible -->
            <div class="blog-busqueda">
                <label for="blog-buscador">Buscar artículos</label>

                <div class="blog-buscador-campo">
                    <span aria-hidden="true">⌕</span>

                    <input
                        id="blog-buscador"
                        type="search"
                        placeholder="Buscar por título o tema..."
                        bind:value={busqueda}
                    />

                    {#if busqueda}
                        <button
                            type="button"
                            class="blog-limpiar"
                            onclick={() => busqueda = ''}
                            aria-label="Borrar búsqueda"
                        >
                            Borrar
                        </button>
                    {/if}
                </div>
            </div>


            <!-- Filtros construidos con las categorías reales -->
            {#if categorias.length > 1}
                <nav class="blog-categorias" aria-label="Filtrar artículos por categoría">
                    {#each categorias as categoria (categoria)}
                        <button
                            type="button"
                            class:activo={categoriaActiva === categoria}
                            aria-pressed={categoriaActiva === categoria}
                            onclick={() => categoriaActiva = categoria}
                        >
                            {categoria}
                        </button>
                    {/each}
                </nav>
            {/if}


            <!-- Mensaje de carga -->
            {#if cargando}
                <div class="blog-estado" role="status" aria-live="polite">
                    <span class="blog-indicador" aria-hidden="true"></span>
                    <p>Cargando artículos...</p>
                </div>

            <!-- Error de lectura -->
            {:else if errorCarga}
                <div class="blog-estado" role="alert">
                    <h3>No pudimos cargar los artículos</h3>
                    <p>
                        Inténtalo de nuevo más tarde. Los artículos
                        no se han modificado.
                    </p>
                </div>

            <!-- No hay publicaciones en Firebase -->
            {:else if articulos.length === 0}
                <div class="blog-estado">
                    <h3>Pronto habrá nuevas lecturas</h3>
                    <p>
                        En este momento no hay artículos publicados.
                        Vuelve a visitarnos próximamente.
                    </p>
                </div>

            <!-- No hay resultados con los filtros actuales -->
            {:else if articulosFiltrados.length === 0}
                <div class="blog-estado">
                    <h3>No encontramos artículos</h3>
                    <p>
                        Prueba con otra palabra o elimina los filtros.
                    </p>

                    <button
                        type="button"
                        class="blog-boton-secundario"
                        onclick={() => {
                            busqueda = '';
                            categoriaActiva = 'Todas';
                        }}
                    >
                        Mostrar todos los artículos
                    </button>
                </div>

            <!-- Cuadrícula de artículos -->
            {:else}
                <div class="blog-grid" aria-label="Artículos publicados">
                    {#each articulosFiltrados as articulo, i (articulo.id)}
                        <article class="blog-card">
                            <!-- Las imágenes ausentes no se sustituyen por fotos ficticias. -->
                            {#if articulo.imagenUrl}
                                <a
                                    class="blog-card-imagen"
                                    href={`/blog/${encodeURIComponent(articulo.slug)}`}
                                    tabindex="-1"
                                    aria-hidden="true"
                                >
                                    <img
                                        src={articulo.imagenUrl}
                                        alt=""
                                        width="1200"
                                        height="800"
                                        loading={i === 0 ? 'eager' : 'lazy'}
                                        decoding="async"
                                    />
                                </a>
                            {:else}
                                <div class="blog-card-sin-imagen" aria-hidden="true">
                                    <span>BienEstar Patraix</span>
                                </div>
                            {/if}

                            <div class="blog-card-contenido">
                                {#if articulo.categoria}
                                    <p class="blog-card-categoria">
                                        {articulo.categoria}
                                    </p>
                                {/if}

                                <h3>
                                    <a href={`/blog/${encodeURIComponent(articulo.slug)}`}>
                                        {articulo.titulo}
                                    </a>
                                </h3>

                                {#if articulo.createdAt}
                                    <time
                                        class="blog-card-fecha"
                                        datetime={new Date(
                                            fechaEnMilisegundos(articulo.createdAt)
                                        ).toISOString()}
                                    >
                                        {formatearFecha(articulo.createdAt)}
                                    </time>
                                {/if}

                                {#if articulo.resumen}
                                    <p class="blog-card-resumen">
                                        {articulo.resumen}
                                    </p>
                                {/if}

                                <a
                                    class="blog-leer"
                                    href={`/blog/${encodeURIComponent(articulo.slug)}`}
                                    aria-label={`Leer el artículo: ${articulo.titulo}`}
                                >
                                    Leer artículo <span aria-hidden="true">↗</span>
                                </a>
                            </div>
                        </article>
                    {/each}
                </div>
            {/if}
        </div>
    </section>


    <!-- =====================================================
         CIERRE
         Un enlace a las tarifas existentes.
         ===================================================== -->

    <section class="blog-cierre">
        <div class="blog-contenedor blog-cierre-contenido">
            <p class="blog-etiqueta">BIENESTAR PATRAIX · VALENCIA</p>

            <h2>
                Un espacio para tu profesión y tu crecimiento.
            </h2>

            <p>
                Descubre las modalidades de alquiler y los espacios
                disponibles para tu práctica profesional.
            </p>

            <a class="blog-boton-principal" href="/precios">
                Consultar precios y tarifas
            </a>
        </div>
    </section>
</main>


<style>
    /* =====================================================
       COLORES Y BASE
       Modifica estas variables para cambiar la identidad
       visual del blog sin tener que editar cada componente.
       ===================================================== */

    .pagina-blog {
        --blog-verde: #68785d;
        --blog-verde-oscuro: #526348;
        --blog-crema: #faf9f5;
        --blog-fondo: #f5f3ed;
        --blog-texto: #30352f;
        --blog-suave: #687169;
        --blog-borde: #e4e1d8;

        color: var(--blog-texto);
        background: var(--blog-fondo);
    }

    .blog-contenedor {
        width: min(100% - 40px, 1180px);
        margin-inline: auto;
    }

    .blog-etiqueta {
        margin: 0 0 16px;
        color: var(--blog-verde);
        font-size: 10px;
        font-weight: 700;
        letter-spacing: .19em;
        line-height: 1.7;
        text-transform: uppercase;
    }


    /* =====================================================
       PRESENTACIÓN
       ===================================================== */

    .blog-intro {
        padding: clamp(64px, 9vw, 110px) 0 74px;
        background: var(--blog-crema);
        text-align: center;
    }

    .blog-intro-contenido {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .blog-intro h1 {
        max-width: 900px;
        margin: 0;
        font-family: "Noto Serif", Georgia, serif;
        font-size: clamp(34px, 5vw, 58px);
        font-weight: 400;
        letter-spacing: -.035em;
        line-height: 1.17;
        text-wrap: balance;
    }

    .blog-intro-texto {
        max-width: 680px;
        margin: 23px 0 0;
        color: var(--blog-suave);
        font-size: 16px;
        line-height: 1.9;
        text-wrap: pretty;
    }

    .blog-adorno {
        margin-top: 28px;
        color: var(--blog-verde);
        font-size: 19px;
    }


    /* =====================================================
       ENCABEZADO DEL LISTADO
       ===================================================== */

    .blog-listado {
        padding: clamp(48px, 7vw, 82px) 0;
    }

    .blog-listado-encabezado {
        display: flex;
        align-items: end;
        justify-content: space-between;
        gap: 20px;
        margin-bottom: 29px;
    }

    .blog-listado-encabezado .blog-etiqueta {
        margin-bottom: 9px;
    }

    .blog-listado h2,
    .blog-cierre h2 {
        margin: 0;
        font-family: "Noto Serif", Georgia, serif;
        font-size: clamp(28px, 3.5vw, 40px);
        font-weight: 400;
        line-height: 1.25;
        text-wrap: balance;
    }

    .blog-contador {
        margin: 0 0 4px;
        color: var(--blog-suave);
        font-size: 12px;
        white-space: nowrap;
    }


    /* =====================================================
       BUSCADOR
       ===================================================== */

    .blog-busqueda {
        max-width: 560px;
        margin-bottom: 20px;
    }

    .blog-busqueda label {
        display: block;
        margin-bottom: 8px;
        font-size: 12px;
        font-weight: 700;
    }

    .blog-buscador-campo {
        display: flex;
        min-height: 48px;
        align-items: center;
        gap: 10px;
        padding: 0 13px;
        border: 1px solid var(--blog-borde);
        border-radius: 9px;
        background: #fff;
    }

    .blog-buscador-campo > span {
        color: var(--blog-verde);
        font-size: 23px;
    }

    .blog-buscador-campo input {
        width: 100%;
        min-width: 0;
        padding: 12px 0;
        border: 0;
        outline: 0;
        background: transparent;
        color: var(--blog-texto);
        font: inherit;
        font-size: 13px;
    }

    .blog-buscador-campo:focus-within {
        border-color: var(--blog-verde);
        outline: 2px solid rgb(104 120 93 / 18%);
    }

    .blog-limpiar {
        padding: 6px;
        border: 0;
        background: transparent;
        color: var(--blog-verde-oscuro);
        cursor: pointer;
        font: inherit;
        font-size: 12px;
        white-space: nowrap;
    }


    /* =====================================================
       FILTROS DE CATEGORÍA
       ===================================================== */

    .blog-categorias {
        display: flex;
        flex-wrap: wrap;
        gap: 9px;
        margin: 0 0 33px;
    }

    .blog-categorias button {
        min-height: 38px;
        padding: 8px 15px;
        border: 1px solid var(--blog-borde);
        border-radius: 999px;
        background: #fff;
        color: var(--blog-texto);
        cursor: pointer;
        font: inherit;
        font-size: 12px;
        transition: background-color 180ms ease, color 180ms ease;
    }

    .blog-categorias button:hover,
    .blog-categorias button.activo {
        border-color: var(--blog-verde);
        background: var(--blog-verde);
        color: #fff;
    }


    /* =====================================================
       TARJETAS
       Las imágenes mantienen una proporción estable.
       ===================================================== */

    .blog-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 30px;
    }

    .blog-card {
        display: flex;
        min-width: 0;
        flex-direction: column;
        overflow: hidden;
        border: 1px solid var(--blog-borde);
        border-radius: 15px;
        background: #fff;
    }

    .blog-card-imagen,
    .blog-card-sin-imagen {
        display: block;
        overflow: hidden;
        aspect-ratio: 3 / 2;
        background: #e9e7df;
    }

    .blog-card-imagen img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 450ms ease;
    }

    .blog-card-sin-imagen {
        display: grid;
        place-items: center;
        color: var(--blog-verde);
        font-family: "Noto Serif", Georgia, serif;
        font-size: 20px;
    }

    .blog-card-contenido {
        display: flex;
        flex: 1;
        flex-direction: column;
        align-items: start;
        padding: 24px;
    }

    .blog-card-categoria {
        margin: 0 0 11px;
        color: var(--blog-verde);
        font-size: 10px;
        font-weight: 700;
        letter-spacing: .14em;
        line-height: 1.6;
        text-transform: uppercase;
    }

    .blog-card h3 {
        margin: 0;
        font-family: "Noto Serif", Georgia, serif;
        font-size: 22px;
        font-weight: 400;
        line-height: 1.4;
        text-wrap: balance;
    }

    .blog-card h3 a {
        color: var(--blog-texto);
        text-decoration: none;
    }

    .blog-card-fecha {
        display: block;
        margin-top: 12px;
        color: var(--blog-suave);
        font-size: 11px;
        line-height: 1.6;
    }

    .blog-card-resumen {
        margin: 14px 0 21px;
        color: var(--blog-suave);
        font-size: 13px;
        line-height: 1.85;
    }

    .blog-leer {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        margin-top: auto;
        padding-top: 9px;
        color: var(--blog-verde-oscuro);
        font-size: 12px;
        font-weight: 700;
        text-decoration: none;
    }

    .blog-leer span {
        transition: transform 180ms ease;
    }


    /* =====================================================
       ESTADOS: CARGA, ERROR Y RESULTADOS VACÍOS
       ===================================================== */

    .blog-estado {
        padding: clamp(30px, 6vw, 58px) 22px;
        border: 1px solid var(--blog-borde);
        border-radius: 14px;
        background: rgb(255 255 255 / 65%);
        text-align: center;
    }

    .blog-estado h3 {
        margin: 0;
        font-family: "Noto Serif", Georgia, serif;
        font-size: 23px;
        font-weight: 400;
    }

    .blog-estado p {
        max-width: 540px;
        margin: 12px auto 0;
        color: var(--blog-suave);
        font-size: 13px;
        line-height: 1.8;
    }

    .blog-indicador {
        display: inline-block;
        width: 10px;
        height: 10px;
        margin-bottom: 8px;
        border-radius: 50%;
        background: var(--blog-verde);
    }

    .blog-boton-secundario {
        margin-top: 20px;
        padding: 11px 16px;
        border: 1px solid var(--blog-verde);
        border-radius: 8px;
        background: transparent;
        color: var(--blog-verde-oscuro);
        cursor: pointer;
        font: inherit;
        font-size: 12px;
    }


    /* =====================================================
       CIERRE Y ENLACE A TARIFAS
       ===================================================== */

    .blog-cierre {
        padding: clamp(46px, 7vw, 78px) 0;
        background: var(--blog-crema);
    }

    .blog-cierre-contenido {
        text-align: center;
    }

    .blog-cierre h2 {
        max-width: 750px;
        margin-inline: auto;
    }

    .blog-cierre-contenido > p:not(.blog-etiqueta) {
        max-width: 600px;
        margin: 17px auto 0;
        color: var(--blog-suave);
        font-size: 14px;
        line-height: 1.8;
    }

    .blog-boton-principal {
        display: inline-flex;
        min-height: 47px;
        align-items: center;
        justify-content: center;
        margin-top: 24px;
        padding: 12px 20px;
        border-radius: 8px;
        background: var(--blog-verde);
        color: #fff;
        font-size: 12px;
        font-weight: 700;
        text-decoration: none;
        transition: background-color 180ms ease;
    }

    .blog-boton-principal:hover {
        background: var(--blog-verde-oscuro);
    }


    /* =====================================================
       HOVER PARA ORDENADORES
       Se desactiva en dispositivos táctiles.
       ===================================================== */

    @media (hover: hover) and (pointer: fine) {
        .blog-card {
            transition: transform 220ms ease, box-shadow 220ms ease;
        }

        .blog-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 12px 26px rgb(48 53 47 / 7%);
        }

        .blog-card:hover .blog-card-imagen img {
            transform: scale(1.035);
        }

        .blog-leer:hover span {
            transform: translateX(3px);
        }
    }


    /* =====================================================
       TABLETAS: dos columnas
       ===================================================== */

    @media (min-width: 620px) {
        .blog-contenedor {
            width: min(100% - 56px, 1180px);
        }

        .blog-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 25px;
        }
    }


    /* =====================================================
       ORDENADORES: tres columnas
       ===================================================== */

    @media (min-width: 1000px) {
        .blog-contenedor {
            width: min(100% - 96px, 1180px);
        }

        .blog-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 28px;
        }
    }


    /* =====================================================
       MÓVILES
       ===================================================== */

    @media (max-width: 619px) {
        .blog-contenedor {
            width: calc(100% - 36px);
        }

        .blog-listado-encabezado {
            align-items: start;
            flex-direction: column;
            gap: 8px;
        }

        .blog-categorias {
            gap: 7px;
        }

        .blog-categorias button {
            padding-inline: 12px;
        }

        .blog-card-contenido {
            padding: 21px;
        }

        .blog-card h3 {
            font-size: 20px;
        }
    }


    /* =====================================================
       ACCESIBILIDAD: foco y movimiento reducido
       ===================================================== */

    .pagina-blog a:focus-visible,
    .pagina-blog button:focus-visible,
    .pagina-blog input:focus-visible {
        outline: 3px solid #9b704d;
        outline-offset: 3px;
    }

    @media (prefers-reduced-motion: reduce) {
        .pagina-blog *,
        .pagina-blog *::before,
        .pagina-blog *::after {
            animation: none !important;
            transition: none !important;
            scroll-behavior: auto !important;
        }
    }

    /* =========================================================
   TAMAÑO UNIFORME DE LOS PÁRRAFOS
   ========================================================= */

main p {
    font-size: 16px;
    line-height: 1.7;
}
</style>
