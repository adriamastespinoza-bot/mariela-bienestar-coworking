<script lang="ts">
    import { onMount } from 'svelte';
    import { goto } from '$app/navigation';

    import {
        onAuthStateChanged,
        signOut
    } from 'firebase/auth';

    import {
        collection,
        deleteDoc,
        doc,
        getDocs,
        serverTimestamp,
        setDoc,
        updateDoc,
        type Firestore,
        type Timestamp
    } from 'firebase/firestore';

    import { getFirebaseClient } from '$lib/firebase/client';

    // ===== SEGURIDAD DEL PANEL =====
    const ADMIN_UID = 'b3boOTXPbiZKHKUcTfiv0yuoQ6b2';

    type Articulo = {
        id: string;
        titulo: string;
        slug: string;
        resumen: string;
        contenido: string;
        categoria: string;
        imagenUrl: string;
        published: boolean;
        createdAt?: Timestamp;
        updatedAt?: Timestamp;
    };

    // ===== ESTADO DE LA PÁGINA =====
    let articulos = $state<Articulo[]>([]);
    let cargando = $state(true);
    let guardando = $state(false);
    let autorizado = $state(false);
    let editandoId = $state<string | null>(null);

    let titulo = $state('');
    let resumen = $state('');
    let contenido = $state('');
    let categoria = $state('Bienestar');
    let imagenUrl = $state('');

    let mensaje = $state('');
    let errorMensaje = $state('');

    // ===== GENERAR SLUG PARA CADA ARTÍCULO =====
    function crearSlug(texto: string): string {
        return texto
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
    }

    // ===== CARGAR ARTÍCULOS DESDE FIRESTORE =====
    async function cargarArticulos(db: Firestore) {
        try {
            const resultado = await getDocs(collection(db, 'blog'));

            articulos = resultado.docs.map((documento) => {
                const datos = documento.data();

                return {
                    id: documento.id,
                    titulo: datos.titulo ?? '',
                    slug: datos.slug ?? '',
                    resumen: datos.resumen ?? '',
                    contenido: datos.contenido ?? '',
                    categoria: datos.categoria ?? 'Bienestar',
                    imagenUrl: datos.imagenUrl ?? '',
                    published: datos.published === true,
                    createdAt: datos.createdAt as Timestamp | undefined,
                    updatedAt: datos.updatedAt as Timestamp | undefined
                };
            });

            // Ordenar por última modificación.
            articulos.sort((a, b) => {
                const fechaA = a.updatedAt?.toMillis() ?? 0;
                const fechaB = b.updatedAt?.toMillis() ?? 0;

                return fechaB - fechaA;
            });
        } catch (error) {
            console.error('Error cargando artículos:', error);
            errorMensaje =
                'No se pudieron cargar los artículos. Comprueba la conexión y los permisos de Firestore.';
        } finally {
            cargando = false;
        }
    }

    // ===== PROTEGER LA RUTA =====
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
            await cargarArticulos(db);
        });

        return cancelarEscucha;
    });

    // ===== LIMPIAR EL FORMULARIO =====
    function limpiarFormulario() {
        editandoId = null;
        titulo = '';
        resumen = '';
        contenido = '';
        categoria = 'Bienestar';
        imagenUrl = '';
        mensaje = '';
        errorMensaje = '';
    }

    // ===== PREPARAR LA EDICIÓN =====
    function editarArticulo(articulo: Articulo) {
        editandoId = articulo.id;
        titulo = articulo.titulo;
        resumen = articulo.resumen;
        contenido = articulo.contenido;
        categoria = articulo.categoria;
        imagenUrl = articulo.imagenUrl;

        mensaje = '';
        errorMensaje = '';

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ===== CREAR O ACTUALIZAR UN ARTÍCULO =====
    async function guardarArticulo(event: SubmitEvent) {
        event.preventDefault();

        if (guardando) return;

        if (!titulo.trim() || !contenido.trim()) {
            errorMensaje = 'El título y el contenido son obligatorios.';
            return;
        }

        guardando = true;
        mensaje = '';
        errorMensaje = '';

        try {
            const { db } = getFirebaseClient();

            const datos = {
                titulo: titulo.trim(),
                slug: `${crearSlug(titulo)}-${(
                    editandoId ?? crypto.randomUUID()
                ).slice(0, 6)}`,
                resumen: resumen.trim(),
                contenido: contenido.trim(),
                categoria,
                imagenUrl: imagenUrl.trim(),
                updatedAt: serverTimestamp()
            };

            if (editandoId) {
                await updateDoc(doc(db, 'blog', editandoId), datos);

                mensaje = 'Artículo actualizado correctamente.';
            } else {
                const referencia = doc(collection(db, 'blog'));

                await setDoc(referencia, {
                    ...datos,
                    published: false,
                    createdAt: serverTimestamp()
                });

                mensaje = 'Artículo creado como borrador.';
            }

            limpiarFormulario();
            await cargarArticulos(db);
        } catch (error) {
            console.error('Error guardando artículo:', error);
            errorMensaje =
                'No se pudo guardar. Comprueba que tu sesión esté activa y las reglas de Firestore estén publicadas.';
        } finally {
            guardando = false;
        }
    }

    // ===== PUBLICAR O DESPUBLICAR =====
    async function cambiarPublicacion(articulo: Articulo) {
        mensaje = '';
        errorMensaje = '';

        try {
            const { db } = getFirebaseClient();

            await updateDoc(doc(db, 'blog', articulo.id), {
                published: !articulo.published,
                updatedAt: serverTimestamp()
            });

            mensaje = articulo.published
                ? 'Artículo despublicado.'
                : 'Artículo publicado.';

            await cargarArticulos(db);
        } catch (error) {
            console.error('Error cambiando publicación:', error);
            errorMensaje = 'No se pudo cambiar el estado del artículo.';
        }
    }

    // ===== ELIMINAR DEFINITIVAMENTE =====
    async function eliminarArticulo(articulo: Articulo) {
        const confirmar = window.confirm(
            `¿Eliminar definitivamente "${articulo.titulo}"? Esta acción no se puede deshacer.`
        );

        if (!confirmar) return;

        mensaje = '';
        errorMensaje = '';

        try {
            const { db } = getFirebaseClient();

            await deleteDoc(doc(db, 'blog', articulo.id));

            // La imagen todavía no se elimina automáticamente:
            // el almacenamiento de imágenes está pendiente de configurar.
            if (editandoId === articulo.id) {
                limpiarFormulario();
            }

            mensaje = 'Artículo eliminado de Firestore.';
            await cargarArticulos(db);
        } catch (error) {
            console.error('Error eliminando artículo:', error);
            errorMensaje = 'No se pudo eliminar el artículo.';
        }
    }

    // ===== FORMATEAR FECHAS =====
    function fechaArticulo(fecha?: Timestamp): string {
        if (!fecha) return 'Fecha pendiente';

        return fecha.toDate().toLocaleDateString('es-ES');
    }
</script>

<svelte:head>
    <title>Administrar blog | BienEstar Patraix</title>
    <meta name="robots" content="noindex, nofollow, noarchive" />
</svelte:head>

{#if autorizado}
    <main class="pagina-blog">
        <!-- ===== ENCABEZADO ===== -->
        <header class="encabezado">
            <div>
                <p class="etiqueta">BIENESTAR PATRAIX</p>
                <h1>Administrar blog</h1>
                <p class="subtitulo">
                    Crea y administra los artículos de tu web.
                </p>
            </div>

            <a class="boton-secundario" href="/gestion-bienestar">
                Volver al panel
            </a>
        </header>

        <!-- ===== MENSAJES ===== -->
        {#if mensaje}
            <p class="mensaje correcto" role="status">{mensaje}</p>
        {/if}

        {#if errorMensaje}
            <p class="mensaje error" role="alert">{errorMensaje}</p>
        {/if}

        <!-- ===== FORMULARIO DE ARTÍCULOS ===== -->
        <section class="panel-formulario">
            <div class="titulo-seccion">
                <div>
                    <p class="etiqueta">CONTENIDO</p>
                    <h2>
                        {editandoId ? 'Editar artículo' : 'Nuevo artículo'}
                    </h2>
                </div>
            </div>

            <form onsubmit={guardarArticulo}>
                <div class="campo">
                    <label for="titulo">Título *</label>
                    <input
                        id="titulo"
                        bind:value={titulo}
                        maxlength="150"
                        placeholder="Escribe el título del artículo"
                        required
                    />
                </div>

                <div class="campo">
                    <label for="categoria">Categoría</label>
                    <input
                        id="categoria"
                        class="campo-categoria"
                        list="lista-categorias"
                        bind:value={categoria}
                        maxlength="50"
                        placeholder="Elige una o escribe la tuya"
                        required/>
                    <datalist id="lista-categorias">
                        <option value="Bienestar"></option>
                        <option value="Salud"></option>
                        <option value="Terapias"></option>
                        <option value="Consejos"></option>
                        <option value="Novedades"></option>
                    </datalist>
                </div>

                <div class="campo">
                    <label for="resumen">Resumen</label>
                    <textarea
                        id="resumen"
                        bind:value={resumen}
                        maxlength="300"
                        rows="3"
                        placeholder="Una breve descripción del artículo"
                    ></textarea>
                </div>

                <div class="campo">
                    <label for="contenido">Contenido *</label>
                    <textarea
                        id="contenido"
                        bind:value={contenido}
                        rows="9"
                        placeholder="Escribe el artículo completo..."
                        required
                    ></textarea>
                </div>

                <div class="campo">
                    <label for="imagenUrl">Dirección de la imagen (opcional)</label>
                    <input
                        id="imagenUrl"
                        type="url"
                        bind:value={imagenUrl}
                        placeholder="https://..."
                    />
                    <small>
                        La subida de imágenes desde el ordenador se añadirá
                        cuando terminemos de configurar el almacenamiento.
                    </small>
                </div>

                <div class="acciones-formulario">
                    <button
                        class="boton-principal"
                        type="submit"
                        disabled={guardando}
                    >
                        {guardando
                            ? 'Guardando...'
                            : editandoId
                              ? 'Guardar cambios'
                              : 'Guardar borrador'}
                    </button>

                    {#if editandoId}
                        <button
                            class="boton-secundario"
                            type="button"
                            onclick={limpiarFormulario}
                            disabled={guardando}
                        >
                            Cancelar edición
                        </button>
                    {/if}
                </div>
            </form>
        </section>

        <!-- ===== LISTA DE ARTÍCULOS ===== -->
        <section class="lista-articulos">
            <div class="titulo-seccion">
                <div>
                    <p class="etiqueta">BIBLIOTECA</p>
                    <h2>Mis artículos</h2>
                </div>

                <span class="contador">{articulos.length} artículos</span>
            </div>

            {#if cargando}
                <p class="estado-vacio">Cargando artículos...</p>
            {:else if articulos.length === 0}
                <p class="estado-vacio">
                    Todavía no hay artículos. Crea el primero con el formulario.
                </p>
            {:else}
                <div class="articulos">
                    {#each articulos as articulo (articulo.id)}
                        <article class="tarjeta-articulo">
                            <div class="articulo-cabecera">
                                <span
                                    class:publicado={articulo.published}
                                    class:borrador={!articulo.published}
                                    class="estado"
                                >
                                    {articulo.published ? 'Publicado' : 'Borrador'}
                                </span>

                                <span class="categoria">
                                    {articulo.categoria}
                                </span>
                            </div>

                            <h3>{articulo.titulo}</h3>

                            <p class="resumen">
                                {articulo.resumen || 'Sin resumen.'}
                            </p>

                            <p class="fecha">
                                Última modificación:
                                {fechaArticulo(articulo.updatedAt)}
                            </p>

                            <div class="acciones-articulo">
                                <button
                                    class="boton-secundario"
                                    type="button"
                                    onclick={() => editarArticulo(articulo)}
                                >
                                    Editar
                                </button>

                                <button
                                    class="boton-principal"
                                    type="button"
                                    onclick={() => cambiarPublicacion(articulo)}
                                >
                                    {articulo.published
                                        ? 'Despublicar'
                                        : 'Publicar'}
                                </button>

                                <button
                                    class="boton-eliminar"
                                    type="button"
                                    onclick={() => eliminarArticulo(articulo)}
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
{/if}

<style>
    /* ===== ESTRUCTURA GENERAL ===== */
    .pagina-blog {
        min-height: 100vh;
        padding: 48px max(22px, calc((100% - 1050px) / 2));
        background: #f5f3ed;
        color: #30352f;
    }

    /* ===== ENCABEZADO ===== */
    .encabezado {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 22px;
        margin-bottom: 34px;
        padding-bottom: 28px;
        border-bottom: 1px solid #deded5;
    }

    .etiqueta {
        margin: 0 0 8px;
        color: #68785d;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 2px;
    }

    h1 {
        margin: 0 0 10px;
        font-size: clamp(28px, 4vw, 40px);
    }

    .subtitulo {
        margin: 0;
        color: #6b6f67;
    }

    /* ===== FORMULARIO Y LISTADO ===== */
    .panel-formulario,
    .lista-articulos {
        margin-bottom: 34px;
        padding: 28px;
        border: 1px solid #e4e0d7;
        border-radius: 15px;
        background: #ffffff;
    }

    .titulo-seccion {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 14px;
        margin-bottom: 24px;
    }

    h2 {
        margin: 0;
        font-size: 25px;
    }

    /* ===== CAMPOS DEL FORMULARIO ===== */
    form {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 20px;
    }

    .campo {
        display: grid;
        align-content: start;
        gap: 8px;
    }

    .campo:nth-child(3),
    .campo:nth-child(4),
    .campo:nth-child(5) {
        grid-column: 1 / -1;
    }

    label {
        font-size: 14px;
        font-weight: 600;
    }

    input,
    textarea {
        box-sizing: border-box;
        width: 100%;
        padding: 12px 14px;
        border: 1px solid #d9d8d1;
        border-radius: 8px;
        background: #fff;
        color: #30352f;
        font: inherit;
        font-size: 14px;
    }

    textarea {
        resize: vertical;
        line-height: 1.6;
    }

    input:focus,
    textarea:focus {
        border-color: #68785d;
        outline: 2px solid rgb(104 120 93 / 15%);
    }

    small {
        color: #73776e;
        font-size: 12px;
        line-height: 1.5;
    }

    /* ===== BOTONES ===== */
    .acciones-formulario,
    .acciones-articulo {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;
    }

    .acciones-formulario {
        grid-column: 1 / -1;
    }

    .boton-principal,
    .boton-secundario,
    .boton-eliminar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 40px;
        padding: 10px 15px;
        border: 1px solid transparent;
        border-radius: 8px;
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        text-align: center;
        text-decoration: none;
        cursor: pointer;
    }

    .boton-principal {
        background: #68785d;
        color: white;
    }

    .boton-principal:hover {
        background: #526348;
    }

    .boton-secundario {
        border-color: #d9d8d1;
        background: #fff;
        color: #30352f;
    }

    .boton-eliminar {
        border-color: #ead1d1;
        background: #fff;
        color: #a12e2e;
    }

    button:disabled {
        cursor: wait;
        opacity: 0.6;
    }

    /* ===== MENSAJES Y CONTADOR ===== */
    .mensaje {
        margin: 0 0 20px;
        padding: 12px 15px;
        border-radius: 8px;
        font-size: 14px;
        line-height: 1.5;
    }

    .correcto {
        background: #eaf2e6;
        color: #385632;
    }

    .error {
        background: #faeaea;
        color: #9a2929;
    }

    .contador {
        color: #6b6f67;
        font-size: 13px;
    }

    .estado-vacio {
        padding: 25px 0;
        color: #6b6f67;
        line-height: 1.6;
    }

    /* ===== TARJETAS DE ARTÍCULOS ===== */
    .articulos {
        display: grid;
        gap: 15px;
    }

    .tarjeta-articulo {
        padding: 22px;
        border: 1px solid #e7e4dc;
        border-radius: 11px;
    }

    .articulo-cabecera {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;
        margin-bottom: 14px;
    }

    .estado,
    .categoria {
        display: inline-block;
        padding: 5px 9px;
        border-radius: 20px;
        font-size: 11px;
        font-weight: 700;
    }

    .publicado {
        background: #e7f2e5;
        color: #356b42;
    }

    .borrador {
        background: #f3eee0;
        color: #7b6330;
    }

    .categoria {
        background: #f2f0eb;
        color: #555a50;
    }

    .tarjeta-articulo h3 {
        margin: 0 0 10px;
        font-size: 20px;
    }

    .resumen {
        margin: 0 0 14px;
        color: #6b6f67;
        line-height: 1.6;
        white-space: pre-line;
    }

    .fecha {
        margin: 0 0 18px;
        color: #777a72;
        font-size: 12px;
    }

    /* ===== DISEÑO MÓVIL ===== */
    @media (max-width: 650px) {
        .pagina-blog {
            padding: 28px 16px;
        }

        .panel-formulario,
        .lista-articulos {
            padding: 20px 16px;
        }

/* ===== OCULTAR FLECHA DEL CAMPO CATEGORÍA ===== */
.campo-categoria {
    appearance: none;
    -webkit-appearance: none;
    background-image: none;
}
}

/* ===== OCULTAR FLECHA DEL CAMPO CATEGORÍA ===== */
.campo-categoria {
    appearance: none;
    -webkit-appearance: none;
    background-image: none;
}

/* Oculta el indicador de sugerencias en navegadores Chromium */
.campo-categoria::-webkit-calendar-picker-indicator {
    display: none !important;
}
</style>