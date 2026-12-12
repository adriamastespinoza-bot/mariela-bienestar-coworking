
<script lang="ts">
    import { onMount } from 'svelte';
    import { goto } from '$app/navigation';
    import { onAuthStateChanged, signOut } from 'firebase/auth';
    import { getFirebaseClient } from '$lib/firebase/client';

    // UID de la única cuenta administradora autorizada.
    const ADMIN_UID = 'b3boOTXPbiZKHKUcTfiv0yuoQ6b2';

    let verificando = $state(true);
    let autorizado = $state(false);
    let cerrandoSesion = $state(false);

    // Comprobar que existe una sesión y que pertenece a la dueña.
    onMount(() => {
        const { auth } = getFirebaseClient();

        const unsubscribe = onAuthStateChanged(auth, async (usuario) => {
            if (!usuario) {
                autorizado = false;
                await goto('/gestion-bienestar/login');
                return;
            }

            if (usuario.uid !== ADMIN_UID) {
                await signOut(auth);
                autorizado = false;
                await goto('/gestion-bienestar/login');
                return;
            }

            autorizado = true;
            verificando = false;
        });

        return unsubscribe;
    });

    // Cerrar la sesión de Firebase.
    async function cerrarSesion() {
        cerrandoSesion = true;

        try {
            const { auth } = getFirebaseClient();
            await signOut(auth);
            await goto('/gestion-bienestar/login');
        } finally {
            cerrandoSesion = false;
        }
    }
</script>

<svelte:head>
    <title>Panel privado | BienEstar Patraix</title>
    <meta name="robots" content="noindex, nofollow, noarchive" />
</svelte:head>

{#if verificando}
    <main class="contenedor">
        <p>Verificando acceso...</p>
    </main>
{:else if autorizado}
    <main class="contenedor">
        <header class="encabezado">
            <div>
                <p class="etiqueta">BIENESTAR PATRAIX</p>
                <h1>Panel de administración</h1>
                <p>Gestiona el contenido de tu espacio.</p>
            </div>

            <button
                class="boton-secundario"
                onclick={cerrarSesion}
                disabled={cerrandoSesion}
            >
                {cerrandoSesion ? 'Cerrando...' : 'Cerrar sesión'}
            </button>
        </header>

        <section class="bienvenida">
            <h2>¡Bienvenida!</h2>
            <p>
                El acceso al panel está preparado. Desde aquí iremos
                incorporando las herramientas para gestionar el blog,
                las reseñas y la configuración de la web.
            </p>
        </section>

        <section class="tarjetas" aria-label="Secciones de administración">
                
                    
                
            <article>
                <h2>Blog</h2>
                <p>Crear, editar, publicar y eliminar artículos.</p>

                <a class="enlace-tarjeta" href="/gestion-bienestar/blog">
                    Administrar blog →
                </a>
            </article>

            <article>
                <h2>Reseñas</h2>
                <p>
                    Revisar, aprobar y eliminar opiniones de visitantes.
                </p>
                <a
                    class="enlace-tarjeta"
                    href="/gestion-bienestar/resenas"
                >
                    Administrar reseñas →
                </a>
            </article>
        </section>

    </main>
{/if}

<style>
    /* ===== ESTRUCTURA PRINCIPAL ===== */
    .contenedor {
        box-sizing: border-box;
        min-height: 100vh;
        padding: 48px max(24px, calc((100% - 1100px) / 2));
        background: #f5f3ed;
        color: #30352f;
        font-family: inherit;
    }

    /* ===== ENCABEZADO DEL PANEL ===== */
    .encabezado {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 24px;
        padding-bottom: 30px;
        border-bottom: 1px solid #deded5;
    }

    .etiqueta {
        color: #68785d;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 2px;
    }

    h1 {
        margin: 10px 0;
        font-size: clamp(28px, 4vw, 42px);
    }

    .encabezado p:not(.etiqueta) {
        color: #6b6f67;
    }

    /* ===== BOTÓN DE CIERRE DE SESIÓN ===== */
    .boton-secundario {
        padding: 12px 18px;
        border: 1px solid #68785d;
        border-radius: 8px;
        background: transparent;
        color: #526348;
        font: inherit;
        cursor: pointer;
    }

    .boton-secundario:disabled {
        cursor: wait;
        opacity: 0.6;
    }

    /* ===== BIENVENIDA ===== */
    .bienvenida {
        max-width: 720px;
        margin: 38px 0;
        line-height: 1.7;
    }

    .bienvenida h2 {
        margin-bottom: 8px;
    }

    /* ===== TARJETAS DE ADMINISTRACIÓN ===== */
    .tarjetas {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 20px;
    }

    .tarjetas article {
        padding: 24px;
        border: 1px solid #e4e0d7;
        border-radius: 14px;
        background: #ffffff;
    }

    .tarjetas h2 {
        font-size: 20px;
    }

    .tarjetas p {
        min-height: 48px;
        color: #6b6f67;
        line-height: 1.6;
    }

    /* ===== ADAPTACIÓN A MÓVILES ===== */
    @media (max-width: 700px) {
        .contenedor {
            padding: 28px 20px;
        }

        .tarjetas {
            grid-template-columns: 1fr;
        }
    }

    
/* ===== ENLACE PARA ABRIR EL ADMINISTRADOR DEL BLOG ===== */
.enlace-tarjeta {
    display: inline-block;
    margin-top: 12px;
    padding: 11px 16px;
    border-radius: 8px;
    background: #68785d;
    color: #ffffff;
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
    transition: background 160ms ease;
}

.enlace-tarjeta:hover {
    background: #526348;
}

</style>
