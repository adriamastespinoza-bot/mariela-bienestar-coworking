<script lang="ts">
    // =====================================================
    // ARTÍCULO DEL BLOG — BIENESTAR PATRAIX
    // Muestra un único artículo publicado, buscado por su "slug".
    // =====================================================

    import { page } from '$app/state';
    import {
        collection,
        doc,
        getDoc,
        getDocs,
        limit,
        query,
        where
    } from 'firebase/firestore';
    import { getFirebaseClient } from '$lib/firebase/client';

    type Articulo = {
        id: string;
        titulo: string;
        resumen: string;
        contenido: string;
        categoria: string;
        imagenUrl: string;
        createdAt?: unknown;
    };

    let articulo = $state<Articulo | null>(null);
    let cargando = $state(true);
    let noEncontrado = $state(false);
    let errorCarga = $state(false);

    function texto(valor: unknown): string {
        return typeof valor === 'string' ? valor.trim() : '';
    }

    function fechaEnMilisegundos(fecha: unknown): number {
        if (!fecha) return 0;

        if (fecha instanceof Date) return fecha.getTime();

        if (typeof fecha === 'string' || typeof fecha === 'number') {
            const tiempo = new Date(fecha).getTime();
            return Number.isFinite(tiempo) ? tiempo : 0;
        }

        if (typeof fecha === 'object') {
            const valor = fecha as {
                toMillis?: () => number;
                toDate?: () => Date;
            };

            if (typeof valor.toMillis === 'function') return valor.toMillis();
            if (typeof valor.toDate === 'function') return valor.toDate().getTime();
        }

        return 0;
    }

    function formatearFecha(fecha: unknown): string {
        const tiempo = fechaEnMilisegundos(fecha);
        if (!tiempo) return '';

        return new Intl.DateTimeFormat('es-ES', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }).format(new Date(tiempo));
    }

    // Convierte el contenido en párrafos. No se usa {@html}, así que
    // el texto nunca se interpreta como código.
    let parrafos = $derived(
        (articulo?.contenido ?? '')
            .split(/\n\s*\n/)
            .map((parrafo) => parrafo.trim())
            .filter(Boolean)
    );

    function convertir(id: string, dato: Record<string, unknown>): Articulo {
        return {
            id,
            titulo: texto(dato.titulo),
            resumen: texto(dato.resumen),
            contenido: texto(dato.contenido),
            categoria: texto(dato.categoria),
            imagenUrl: texto(dato.imagenUrl),
            createdAt: dato.createdAt
        };
    }

    // Se vuelve a cargar si cambia la dirección del artículo.
    $effect(() => {
        const slug = page.params.slug ?? '';
        let cancelado = false;

        cargando = true;
        noEncontrado = false;
        errorCarga = false;
        articulo = null;

        async function cargarArticulo() {
            try {
                const { db } = getFirebaseClient();

                // 1. Se busca por el campo "slug".
                const resultado = await getDocs(
                    query(
                        collection(db, 'blog'),
                        where('slug', '==', slug),
                        where('published', '==', true),
                        limit(1)
                    )
                );

                let encontrado: Articulo | null = null;

                if (!resultado.empty) {
                    const documento = resultado.docs[0];
                    encontrado = convertir(documento.id, documento.data());
                } else {
                    // 2. Si el artículo no tiene slug, la lista usa su id.
                    try {
                        const documento = await getDoc(doc(db, 'blog', slug));
                        const dato = documento.data();

                        if (documento.exists() && dato?.published === true) {
                            encontrado = convertir(documento.id, dato);
                        }
                    } catch {
                        // Sin permiso de lectura: se trata como no encontrado.
                    }
                }

                if (cancelado) return;

                if (encontrado && encontrado.titulo) {
                    articulo = encontrado;
                } else {
                    noEncontrado = true;
                }
            } catch (error) {
                console.error('No se pudo cargar el artículo:', error);
                if (!cancelado) errorCarga = true;
            } finally {
                if (!cancelado) cargando = false;
            }
        }

        void cargarArticulo();

        return () => {
            cancelado = true;
        };
    });
</script>

<svelte:head>
    {#if articulo}
        <title>{articulo.titulo} | BienEstar Patraix</title>
        <meta
            name="description"
            content={articulo.resumen || `${articulo.titulo} — Blog de BienEstar Patraix, Valencia.`}
        />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={articulo.titulo} />
        <meta
            property="og:description"
            content={articulo.resumen || `${articulo.titulo} — Blog de BienEstar Patraix.`}
        />
    {:else}
        <title>Blog | BienEstar Patraix</title>
        {#if noEncontrado || errorCarga}
            <meta name="robots" content="noindex" />
        {/if}
    {/if}
</svelte:head>


<main class="pagina-articulo">
    <div class="articulo-contenedor">
        <a class="articulo-volver" href="/blog">
            <span aria-hidden="true">←</span> Volver al blog
        </a>

        {#if cargando}
            <div class="articulo-estado" role="status" aria-live="polite">
                <p>Cargando artículo...</p>
            </div>

        {:else if errorCarga}
            <div class="articulo-estado" role="alert">
                <h1>No pudimos cargar el artículo</h1>
                <p>Inténtalo de nuevo más tarde.</p>
            </div>

        {:else if noEncontrado || !articulo}
            <div class="articulo-estado">
                <h1>Artículo no encontrado</h1>
                <p>Puede que se haya retirado o que la dirección no sea correcta.</p>
                <a class="articulo-boton" href="/blog">Ver todos los artículos</a>
            </div>

        {:else}
            <article>
                <header class="articulo-cabecera">
                    {#if articulo.categoria}
                        <p class="articulo-categoria">{articulo.categoria}</p>
                    {/if}

                    <h1>{articulo.titulo}</h1>

                    {#if articulo.createdAt}
                        <time
                            class="articulo-fecha"
                            datetime={new Date(
                                fechaEnMilisegundos(articulo.createdAt)
                            ).toISOString()}
                        >
                            {formatearFecha(articulo.createdAt)}
                        </time>
                    {/if}

                    {#if articulo.resumen}
                        <p class="articulo-resumen">{articulo.resumen}</p>
                    {/if}
                </header>

                {#if articulo.imagenUrl}
                    <img
                        class="articulo-imagen"
                        src={articulo.imagenUrl}
                        alt=""
                        width="1200"
                        height="800"
                        decoding="async"
                    />
                {/if}

                <div class="articulo-texto">
                    {#each parrafos as parrafo, i (i)}
                        <p>{parrafo}</p>
                    {/each}
                </div>
            </article>

            <aside class="articulo-cierre">
                <p>¿Buscas un espacio para tu práctica profesional?</p>
                <a class="articulo-boton" href="/precios">
                    Consultar precios y tarifas
                </a>
            </aside>
        {/if}
    </div>
</main>


<style>
    .pagina-articulo {
        --blog-verde: #68785d;
        --blog-verde-oscuro: #526348;
        --blog-crema: #faf9f5;
        --blog-fondo: #f5f3ed;
        --blog-texto: #30352f;
        --blog-suave: #687169;
        --blog-borde: #e4e1d8;

        min-height: 70vh;
        padding: clamp(36px, 6vw, 72px) 0 clamp(56px, 8vw, 96px);
        background: var(--blog-fondo);
        color: var(--blog-texto);
    }

    .articulo-contenedor {
        width: min(100% - 36px, 760px);
        margin-inline: auto;
    }

    .articulo-volver {
        display: inline-flex;
        gap: 8px;
        margin-bottom: 30px;
        color: var(--blog-verde-oscuro);
        font-size: 13px;
        font-weight: 700;
        text-decoration: none;
    }

    .articulo-cabecera {
        margin-bottom: 28px;
    }

    .articulo-categoria {
        margin: 0 0 14px;
        color: var(--blog-verde);
        font-size: 10px;
        font-weight: 700;
        letter-spacing: .16em;
        text-transform: uppercase;
    }

    .pagina-articulo h1 {
        margin: 0;
        font-family: "Noto Serif", Georgia, serif;
        font-size: clamp(30px, 5vw, 46px);
        font-weight: 400;
        letter-spacing: -.025em;
        line-height: 1.2;
        text-wrap: balance;
    }

    .articulo-fecha {
        display: block;
        margin-top: 16px;
        color: var(--blog-suave);
        font-size: 12px;
    }

    .articulo-resumen {
        margin: 20px 0 0;
        color: var(--blog-suave);
        font-size: 17px;
        line-height: 1.8;
    }

    .articulo-imagen {
        display: block;
        width: 100%;
        height: auto;
        margin: 0 0 34px;
        border-radius: 14px;
        aspect-ratio: 3 / 2;
        object-fit: cover;
    }

    .articulo-texto p {
        margin: 0 0 1.4em;
        font-size: 16px;
        line-height: 1.95;
        white-space: pre-line;
    }

    .articulo-estado {
        padding: clamp(30px, 6vw, 58px) 22px;
        border: 1px solid var(--blog-borde);
        border-radius: 14px;
        background: rgb(255 255 255 / 65%);
        text-align: center;
    }

    .articulo-estado p {
        margin: 12px 0 0;
        color: var(--blog-suave);
        font-size: 14px;
    }

    .articulo-cierre {
        margin-top: 48px;
        padding: 30px 22px;
        border-radius: 14px;
        background: var(--blog-crema);
        text-align: center;
    }

    .articulo-cierre p {
        margin: 0;
        font-family: "Noto Serif", Georgia, serif;
        font-size: 20px;
    }

    .articulo-boton {
        display: inline-flex;
        min-height: 46px;
        align-items: center;
        margin-top: 20px;
        padding: 12px 20px;
        border-radius: 8px;
        background: var(--blog-verde);
        color: #fff;
        font-size: 12px;
        font-weight: 700;
        text-decoration: none;
    }

    .articulo-boton:hover {
        background: var(--blog-verde-oscuro);
    }

    .pagina-articulo a:focus-visible {
        outline: 3px solid #9b704d;
        outline-offset: 3px;
    }

    @media (max-width: 680px) {
    .pagina-articulo p {
        font-size: 16px !important;
        line-height: 1.7 !important;
    }
}
</style>
