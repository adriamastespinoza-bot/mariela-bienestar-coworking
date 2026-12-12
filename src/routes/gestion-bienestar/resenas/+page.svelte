<script lang="ts">
    import { onMount } from 'svelte';
    import { goto } from '$app/navigation';
    import { onAuthStateChanged, signOut } from 'firebase/auth';
    import {
        collection,
        deleteDoc,
        doc,
        getDocs,
        serverTimestamp,
        updateDoc,
        type Firestore,
        type Timestamp
    } from 'firebase/firestore';
    import { getFirebaseClient } from '$lib/firebase/client';

    // UID autorizado para administrar las reseñas.
    const ADMIN_UID = 'b3boOTXPbiZKHKUcTfiv0yuoQ6b2';

    type Resena = {
        id: string;
        nombre: string;
        profesion: string;
        texto: string;
        estrellas: number;
        aprobada: boolean;
        createdAt?: Timestamp;
        updatedAt?: Timestamp;
    };

    let resenas = $state<Resena[]>([]);
    let autorizado = $state(false);
    let cargando = $state(true);
    let procesandoId = $state<string | null>(null);
    let mensaje = $state('');
    let errorMensaje = $state('');

    let totalResenas = $derived(resenas.length);
    let pendientes = $derived(resenas.filter((resena) => !resena.aprobada).length);
    let aprobadas = $derived(resenas.filter((resena) => resena.aprobada).length);

    async function cargarResenas(db: Firestore) {
        cargando = true;
        errorMensaje = '';

        try {
            const resultado = await getDocs(collection(db, 'resenas'));

            const resenasCargadas: Resena[] = resultado.docs.map((documento) => {
                const datos = documento.data();
                const estrellasValor = Number(datos.estrellas ?? 0);

                return {
                    id: documento.id,
                    nombre: datos.nombre ?? 'Visitante',
                    profesion: datos.profesion ?? '',
                    texto: datos.texto ?? '',
                    estrellas: Number.isFinite(estrellasValor)
                        ? Math.min(5, Math.max(0, Math.round(estrellasValor)))
                        : 0,
                    aprobada: datos.aprobada === true,
                    createdAt: datos.createdAt as Timestamp | undefined,
                    updatedAt: datos.updatedAt as Timestamp | undefined
                };
            });

            resenasCargadas.sort((a, b) => {
                const fechaA = a.createdAt?.toMillis() ?? 0;
                const fechaB = b.createdAt?.toMillis() ?? 0;
                return fechaB - fechaA;
            });

            resenas = resenasCargadas;
        } catch (error) {
            console.error('Error cargando reseñas:', error);
            errorMensaje =
                'No se pudieron cargar las reseñas. Comprueba la conexión y los permisos de Firestore.';
        } finally {
            cargando = false;
        }
    }

    onMount(() => {
        const { auth, db } = getFirebaseClient();

        const cancelarEscucha = onAuthStateChanged(auth, async (usuario) => {
            if (!usuario) {
                await goto('/gestion-bienestar/login');
                return;
            }

            if (usuario.uid !== ADMIN_UID) {
                await signOut(auth);
                await goto('/gestion-bienestar/login');
                return;
            }

            autorizado = true;
            await cargarResenas(db);
        });

        return cancelarEscucha;
    });

    // Actualiza la interfaz al confirmar el cambio en Firestore.
    async function cambiarAprobacion(resena: Resena) {
        if (procesandoId !== null) return;

        procesandoId = resena.id;
        mensaje = '';
        errorMensaje = '';

        try {
            const { db } = getFirebaseClient();
            const nuevaAprobacion = !resena.aprobada;

            await updateDoc(doc(db, 'resenas', resena.id), {
                aprobada: nuevaAprobacion,
                updatedAt: serverTimestamp()
            });

            resenas = resenas.map((item) =>
                item.id === resena.id
                    ? { ...item, aprobada: nuevaAprobacion }
                    : item
            );

            mensaje = nuevaAprobacion
                ? 'Reseña aprobada correctamente.'
                : 'Reseña ocultada de la web.';
        } catch (error) {
            console.error('Error actualizando reseña:', error);
            errorMensaje =
                'No se pudo actualizar la reseña. Comprueba los permisos de Firestore e inténtalo de nuevo.';
        } finally {
            procesandoId = null;
        }
    }

    async function eliminarResena(resena: Resena) {
        if (procesandoId !== null) return;

        const confirmar = window.confirm(
            `¿Quieres eliminar definitivamente la reseña de ${resena.nombre}? Esta acción no se puede deshacer.`
        );

        if (!confirmar) return;

        procesandoId = resena.id;
        mensaje = '';
        errorMensaje = '';

        try {
            const { db } = getFirebaseClient();

            await deleteDoc(doc(db, 'resenas', resena.id));

            resenas = resenas.filter((item) => item.id !== resena.id);
            mensaje = 'Reseña eliminada definitivamente.';
        } catch (error) {
            console.error('Error eliminando reseña:', error);
            errorMensaje =
                'No se pudo eliminar la reseña. Comprueba los permisos de Firestore e inténtalo de nuevo.';
        } finally {
            procesandoId = null;
        }
    }

    function fechaResena(fecha?: Timestamp): string {
        if (!fecha) return 'Fecha no disponible';

        return fecha.toDate().toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }
</script>

<svelte:head>
    <title>Administrar reseñas | BienEstar Patraix</title>
    <meta name="robots" content="noindex, nofollow, noarchive" />
</svelte:head>

{#if autorizado}
    <main class="pagina-resenas">
        <header class="encabezado">
            <div class="encabezado__texto">
                <p class="etiqueta">BIENESTAR PATRAIX</p>
                <h1>Administrar reseñas</h1>
                <p class="subtitulo">
                    Gestiona las opiniones de las personas que visitan tu espacio.
                </p>
            </div>

            <a class="boton boton--secundario" href="/gestion-bienestar">
                Volver al panel
            </a>
        </header>

        {#if mensaje}
            <p class="mensaje mensaje--correcto" role="status">
                {mensaje}
            </p>
        {/if}

        {#if errorMensaje}
            <p class="mensaje mensaje--error" role="alert">
                {errorMensaje}
            </p>
        {/if}

        <section class="resumen" aria-label="Resumen de reseñas">
            <article class="resumen__tarjeta">
                <span class="resumen__etiqueta">Total de opiniones</span>
                <strong>{totalResenas}</strong>
                <span class="resumen__detalle">Reseñas recibidas</span>
            </article>

            <article class="resumen__tarjeta">
                <span class="resumen__etiqueta">Pendientes</span>
                <strong>{pendientes}</strong>
                <span class="resumen__detalle">Esperan tu revisión</span>
            </article>

            <article class="resumen__tarjeta">
                <span class="resumen__etiqueta">Aprobadas</span>
                <strong>{aprobadas}</strong>
                <span class="resumen__detalle">Pueden mostrarse en la web</span>
            </article>
        </section>

        <section class="lista-resenas" aria-labelledby="titulo-lista">
            <div class="lista-resenas__cabecera">
                <div>
                    <p class="etiqueta">OPINIONES DE VISITANTES</p>
                    <h2 id="titulo-lista">Todas las reseñas</h2>
                </div>

                <button
                    class="boton boton--secundario"
                    type="button"
                    onclick={() => cargarResenas(getFirebaseClient().db)}
                    disabled={cargando || procesandoId !== null}
                >
                    {cargando ? 'Actualizando…' : 'Actualizar lista'}
                </button>
            </div>

            {#if cargando}
                <div class="estado-vacio">
                    <p>Cargando reseñas…</p>
                </div>
            {:else if resenas.length === 0}
                <div class="estado-vacio">
                    <span class="estado-vacio__simbolo" aria-hidden="true">☆</span>
                    <h3>Aún no hay reseñas</h3>
                    <p>
                        Cuando recibas opiniones, aparecerán aquí para que puedas
                        revisarlas y decidir cuáles publicar.
                    </p>
                </div>
            {:else}
                <div class="tarjetas-resenas">
                    {#each resenas as resena (resena.id)}
                        <article class="resena">
                            <div class="resena__cabecera">
                                <span
                                    class="estado"
                                    class:estado--aprobada={resena.aprobada}
                                    class:estado--pendiente={!resena.aprobada}
                                >
                                    {resena.aprobada ? 'Aprobada' : 'Pendiente'}
                                </span>

                                <time class="resena__fecha">
                                    {fechaResena(resena.createdAt)}
                                </time>
                            </div>

                            <div
                                class="estrellas"
                                aria-label={`${resena.estrellas} de 5 estrellas`}
                            >
                                {#each [1, 2, 3, 4, 5] as estrella}
                                    <span
                                        class="estrella"
                                        class:estrella--activa={estrella <= resena.estrellas}
                                        aria-hidden="true"
                                    >★</span>
                                {/each}
                            </div>

                            <blockquote class="resena__texto">
                                “{resena.texto || 'Esta reseña no contiene texto.'}”
                            </blockquote>

                            <div class="resena__autor">
                                <span class="autor__avatar" aria-hidden="true">
                                    {resena.nombre.trim().charAt(0).toUpperCase() || '?'}
                                </span>

                                <div class="autor__datos">
                                    <h3>{resena.nombre}</h3>

                                    {#if resena.profesion}
                                        <p>{resena.profesion}</p>
                                    {/if}
                                </div>
                            </div>

                            <div class="resena__acciones">
                                <button
                                    class="boton boton--principal"
                                    type="button"
                                    onclick={() => cambiarAprobacion(resena)}
                                    disabled={procesandoId !== null}
                                    aria-busy={procesandoId === resena.id}
                                >
                                    {#if procesandoId === resena.id}
                                        Guardando…
                                    {:else if resena.aprobada}
                                        Ocultar reseña
                                    {:else}
                                        Aprobar reseña
                                    {/if}
                                </button>

                                <button
                                    class="boton boton--eliminar"
                                    type="button"
                                    onclick={() => eliminarResena(resena)}
                                    disabled={procesandoId !== null}
                                >
                                    Eliminar
                                </button>
                            </div>
                        </article>
                    {/each}
                </div>
            {/if}
        </section>
    </main>
{:else}
    <main class="pagina-resenas">
        <p class="estado-cargando">Comprobando acceso al panel…</p>
    </main>
{/if}

<style>
    .pagina-resenas {
        --fondo: #f5f3ed;
        --blanco: #ffffff;
        --texto: #30352f;
        --texto-suave: #6b6f67;
        --verde: #68785d;
        --verde-oscuro: #526348;
        --borde: #e3dfd6;

        box-sizing: border-box;
        min-height: 100vh;
        padding: 44px max(22px, calc((100% - 1120px) / 2));
        background: var(--fondo);
        color: var(--texto);
    }

    .pagina-resenas * {
        box-sizing: border-box;
    }

    .encabezado {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 24px;
        margin-bottom: 32px;
        padding-bottom: 29px;
        border-bottom: 1px solid var(--borde);
    }

    .encabezado__texto {
        min-width: 0;
        flex: 1 1 300px;
    }

    .etiqueta {
        margin: 0 0 10px;
        color: var(--verde);
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 2.5px;
        line-height: 1.6;
    }

    h1 {
        margin: 0;
        font-family: Georgia, 'Times New Roman', serif;
        font-size: clamp(32px, 5vw, 48px);
        font-weight: 400;
        letter-spacing: -1px;
        line-height: 1.15;
        overflow-wrap: anywhere;
    }

    .subtitulo {
        margin: 13px 0 0;
        color: var(--texto-suave);
        font-size: 15px;
        line-height: 1.7;
    }

    .boton {
        display: inline-flex;
        min-width: 0;
        min-height: 42px;
        align-items: center;
        justify-content: center;
        padding: 11px 14px;
        border: 1px solid transparent;
        border-radius: 8px;
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        line-height: 1.35;
        text-align: center;
        text-decoration: none;
        white-space: normal;
        overflow-wrap: anywhere;
        cursor: pointer;
        transition: background 160ms ease, border-color 160ms ease;
    }

    .boton:focus-visible {
        outline: 2px solid var(--verde);
        outline-offset: 3px;
    }

    .boton:disabled {
        cursor: wait;
        opacity: 0.65;
    }

    .boton--principal {
        background: var(--verde);
        color: #fff;
    }

    .boton--principal:hover:not(:disabled) {
        background: var(--verde-oscuro);
    }

    .boton--secundario {
        border-color: var(--borde);
        background: var(--blanco);
        color: var(--texto);
    }

    .boton--secundario:hover:not(:disabled) {
        border-color: var(--verde);
        background: #fbfaf7;
    }

    .boton--eliminar {
        border-color: #ead1d1;
        background: #fffafa;
        color: #9b3939;
    }

    .boton--eliminar:hover:not(:disabled) {
        background: #f8eaea;
    }

    .mensaje {
        margin: 0 0 20px;
        padding: 13px 16px;
        border-radius: 8px;
        font-size: 14px;
        line-height: 1.6;
        overflow-wrap: anywhere;
    }

    .mensaje--correcto {
        background: #eaf1e6;
        color: #385632;
    }

    .mensaje--error {
        background: #f8e9e7;
        color: #922d2d;
    }

    .resumen {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 16px;
        margin-bottom: 34px;
    }

    .resumen__tarjeta {
        display: flex;
        min-width: 0;
        flex-direction: column;
        align-items: flex-start;
        gap: 7px;
        padding: 24px;
        border: 1px solid var(--borde);
        border-radius: 12px;
        background: var(--blanco);
    }

    .resumen__etiqueta {
        color: var(--texto-suave);
        font-size: 13px;
    }

    .resumen__tarjeta strong {
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 39px;
        font-weight: 400;
        line-height: 1.2;
    }

    .resumen__detalle {
        color: var(--texto-suave);
        font-size: 12px;
        line-height: 1.5;
    }

    .lista-resenas {
        min-width: 0;
        padding: 28px;
        border: 1px solid var(--borde);
        border-radius: 14px;
        background: var(--blanco);
    }

    .lista-resenas__cabecera {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 16px;
        margin-bottom: 25px;
        padding-bottom: 22px;
        border-bottom: 1px solid #efede7;
    }

    .lista-resenas__cabecera .etiqueta {
        margin-bottom: 7px;
    }

    .lista-resenas__cabecera h2 {
        margin: 0;
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 27px;
        font-weight: 400;
        overflow-wrap: anywhere;
    }

    .tarjetas-resenas {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        align-items: start;
        gap: 17px;
    }

    .resena {
        min-width: 0;
        padding: 22px;
        border: 1px solid #e9e5dc;
        border-radius: 11px;
        background: #fff;
    }

    .resena__cabecera {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px;
    }

    .estado {
        display: inline-flex;
        align-items: center;
        padding: 6px 10px;
        border-radius: 20px;
        font-size: 11px;
        font-weight: 700;
    }

    .estado--aprobada {
        background: #e8f2e5;
        color: #37643a;
    }

    .estado--pendiente {
        background: #f5efdf;
        color: #7f6427;
    }

    .resena__fecha {
        color: #85877f;
        font-size: 11px;
    }

    .estrellas {
        display: flex;
        gap: 4px;
        margin-top: 17px;
    }

    .estrella {
        color: #d8d7d0;
        font-size: 20px;
        line-height: 1;
    }

    .estrella--activa {
        color: #b48a46;
    }

    .resena__texto {
        margin: 16px 0 20px;
        color: #565b52;
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 16px;
        line-height: 1.8;
        overflow-wrap: anywhere;
        white-space: pre-line;
    }

    .resena__autor {
        display: flex;
        min-width: 0;
        align-items: center;
        gap: 12px;
        padding-top: 17px;
        border-top: 1px solid #efede7;
    }

    .autor__avatar {
        display: grid;
        width: 42px;
        height: 42px;
        flex: 0 0 42px;
        place-items: center;
        border-radius: 50%;
        background: #e9ede3;
        color: var(--verde-oscuro);
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 19px;
    }

    .autor__datos {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .resena__autor h3 {
        margin: 0;
        font-size: 14px;
        font-weight: 700;
        overflow-wrap: anywhere;
    }

    .resena__autor p {
        margin: 4px 0 0;
        color: var(--texto-suave);
        font-size: 12px;
        line-height: 1.5;
        overflow-wrap: anywhere;
    }

    /* Mantiene los botones dentro de la tarjeta y evita desbordamientos. */
    .resena__acciones {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 9px;
        width: 100%;
        min-width: 0;
        margin-top: 20px;
    }

    .resena__acciones .boton {
        width: 100%;
        min-width: 0;
        padding-inline: 10px;
    }

    .estado-vacio {
        padding: 42px 16px;
        text-align: center;
    }

    .estado-vacio__simbolo {
        display: block;
        margin-bottom: 12px;
        color: #9ca58f;
        font-size: 43px;
    }

    .estado-vacio h3 {
        margin: 0;
        font-family: Georgia, 'Times New Roman', serif;
        font-size: 23px;
        font-weight: 400;
    }

    .estado-vacio p,
    .estado-cargando {
        max-width: 470px;
        margin: 12px auto 0;
        color: var(--texto-suave);
        font-size: 14px;
        line-height: 1.8;
    }

    @media (max-width: 850px) {
        .pagina-resenas {
            padding: 32px 22px;
        }

        .tarjetas-resenas {
            grid-template-columns: 1fr;
        }

        .resumen {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 10px;
        }

        .resumen__tarjeta {
            padding: 18px;
        }
    }

    @media (max-width: 560px) {
        .pagina-resenas {
            padding: 25px 15px;
        }

        .encabezado {
            align-items: flex-start;
        }

        .encabezado > .boton,
        .lista-resenas__cabecera > .boton {
            width: 100%;
        }

        .resumen {
            grid-template-columns: 1fr;
            gap: 10px;
        }

        .resumen__tarjeta {
            padding: 18px;
        }

        .resumen__tarjeta strong {
            font-size: 33px;
        }

        .lista-resenas {
            padding: 20px 14px;
        }

        .lista-resenas__cabecera {
            align-items: flex-start;
        }

        .resena {
            padding: 18px;
        }

        .resena__acciones {
            grid-template-columns: 1fr;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .boton {
            transition: none;
        }
    }
</style>