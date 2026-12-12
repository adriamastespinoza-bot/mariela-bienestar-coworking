
<script lang="ts">
    import { onMount } from 'svelte';
    import { goto } from '$app/navigation';

    import {
        browserLocalPersistence,
        onAuthStateChanged,
        sendPasswordResetEmail,
        setPersistence,
        signInWithEmailAndPassword,
        signOut
    } from 'firebase/auth';

    import { getFirebaseClient } from '$lib/firebase/client';

    // UID de la cuenta administradora de BienEstar.
    // La seguridad real también está protegida por Firestore.
    const ADMIN_UID = 'b3boOTXPbiZKHKUcTfiv0yuoQ6b2';

    let email = $state('');
    let password = $state('');
    let cargando = $state(false);
    let recuperando = $state(false);
    let errorMensaje = $state('');
    let mensaje = $state('');

    // Si ya existe una sesión, solo la cuenta administradora
    // puede entrar en el panel.
    onMount(() => {
        const { auth } = getFirebaseClient();

        const unsubscribe = onAuthStateChanged(auth, async (usuario) => {
            if (!usuario) return;

            if (usuario.uid === ADMIN_UID) {
                await goto('/gestion-bienestar');
            } else {
                await signOut(auth);
                errorMensaje = 'Esta cuenta no tiene permisos para acceder.';
            }
        });

        return unsubscribe;
    });

    // Inicio de sesión con correo y contraseña.
    async function iniciarSesion(event: SubmitEvent) {
        event.preventDefault();

        if (cargando) return;

        cargando = true;
        errorMensaje = '';
        mensaje = '';

        try {
            const { auth } = getFirebaseClient();

            await setPersistence(auth, browserLocalPersistence);

            const credencial = await signInWithEmailAndPassword(
                auth,
                email.trim(),
                password
            );

            if (credencial.user.uid !== ADMIN_UID) {
                await signOut(auth);

                errorMensaje = 'Esta cuenta no tiene permisos para acceder.';
                return;
            }

            await goto('/gestion-bienestar');
        } catch (error: unknown) {
            const codigo = (error as { code?: string }).code;

            if (
                codigo === 'auth/invalid-credential' ||
                codigo === 'auth/user-not-found' ||
                codigo === 'auth/wrong-password' ||
                codigo === 'auth/invalid-email'
            ) {
                errorMensaje = 'El correo o la contraseña no son correctos.';
            } else if (codigo === 'auth/too-many-requests') {
                errorMensaje =
                    'Demasiados intentos. Espera un momento y vuelve a probar.';
            } else {
                errorMensaje =
                    'No se pudo iniciar sesión. Comprueba tu conexión e inténtalo otra vez.';
            }
        } finally {
            cargando = false;
        }
    }

    // Recuperación de contraseña por correo electrónico.
    async function recuperarContrasena() {
        errorMensaje = '';
        mensaje = '';

        if (!email.trim()) {
            errorMensaje =
                'Escribe tu correo electrónico para recibir el enlace de recuperación.';
            return;
        }

        recuperando = true;

        try {
            const { auth } = getFirebaseClient();

            await sendPasswordResetEmail(auth, email.trim());

            mensaje =
                'Si el correo está registrado, recibirás las instrucciones de recuperación.';
        } catch {
            // Mensaje genérico para no revelar si una cuenta existe.
            mensaje =
                'Si el correo está registrado, recibirás las instrucciones de recuperación.';
        } finally {
            recuperando = false;
        }
    }
</script>

<svelte:head>
    <title>Acceso privado | BienEstar Patraix</title>
    <meta
        name="description"
        content="Acceso privado de administración de BienEstar Patraix."
    />
    <meta
        name="robots"
        content="noindex, nofollow, noarchive, nosnippet"
    />
</svelte:head>

<main class="login-page">
    <section class="login-card" aria-labelledby="login-titulo">
        <div class="marca">
            <span class="marca-icono" aria-hidden="true">B</span>
            <p>BIENESTAR PATRAIX</p>
        </div>

        <p class="etiqueta">ZONA PRIVADA</p>

        <h1 id="login-titulo">Bienvenida de nuevo</h1>

        <p class="descripcion">
            Accede al panel para administrar los artículos y las reseñas
            de tu espacio.
        </p>

        <form onsubmit={iniciarSesion}>
            <div class="campo">
                <label for="email">Correo electrónico</label>

                <input
                    id="email"
                    type="email"
                    bind:value={email}
                    placeholder="tu@correo.com"
                    autocomplete="username"
                    required
                    disabled={cargando}
                />
            </div>

            <div class="campo">
                <label for="password">Contraseña</label>

                <input
                    id="password"
                    type="password"
                    bind:value={password}
                    placeholder="Introduce tu contraseña"
                    autocomplete="current-password"
                    required
                    disabled={cargando}
                />
            </div>

            {#if errorMensaje}
                <p class="mensaje error" role="alert">
                    {errorMensaje}
                </p>
            {/if}

            {#if mensaje}
                <p class="mensaje correcto" role="status">
                    {mensaje}
                </p>
            {/if}

            <button
                class="boton-principal"
                type="submit"
                disabled={cargando || recuperando}
            >
                {cargando ? 'Comprobando acceso…' : 'Iniciar sesión'}
            </button>
        </form>

        <button
            class="boton-recuperar"
            type="button"
            onclick={recuperarContrasena}
            disabled={cargando || recuperando}
        >
            {recuperando
                ? 'Enviando instrucciones…'
                : '¿Olvidaste tu contraseña?'}
        </button>

        <p class="nota-privacidad">
            Acceso exclusivo para la administración de BienEstar Patraix.
        </p>
    </section>
</main>

<style>
    /* ===== PÁGINA DE ACCESO ===== */
    .login-page {
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: 32px 20px;
        background: #f4f1eb;
        color: #30352f;
        font-family: inherit;
    }

    /* ===== TARJETA DE INICIO DE SESIÓN ===== */
    .login-card {
        width: 100%;
        max-width: 440px;
        padding: 40px;
        border: 1px solid #e5e0d7;
        border-radius: 18px;
        background: #ffffff;
        box-shadow: 0 16px 45px rgb(44 48 39 / 8%);
    }

    /* ===== MARCA ===== */
    .marca {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 38px;
    }

    .marca-icono {
        display: grid;
        width: 42px;
        height: 42px;
        place-items: center;
        border-radius: 50%;
        background: #68785d;
        color: #ffffff;
        font-size: 22px;
        font-weight: 700;
    }

    .marca p {
        margin: 0;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 2px;
    }

    /* ===== TÍTULOS ===== */
    .etiqueta {
        margin: 0 0 10px;
        color: #68785d;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 2px;
    }

    h1 {
        margin: 0 0 12px;
        font-size: clamp(27px, 5vw, 34px);
        font-weight: 600;
        line-height: 1.2;
    }

    .descripcion {
        margin: 0 0 28px;
        color: #6b6f67;
        font-size: 14px;
        line-height: 1.7;
    }

    /* ===== FORMULARIO ===== */
    form {
        display: grid;
        gap: 20px;
    }

    .campo {
        display: grid;
        gap: 8px;
    }

    label {
        font-size: 13px;
        font-weight: 600;
    }

    input {
        box-sizing: border-box;
        width: 100%;
        min-height: 48px;
        padding: 12px 14px;
        border: 1px solid #d9d8d1;
        border-radius: 9px;
        background: #ffffff;
        color: #30352f;
        font: inherit;
        font-size: 14px;
    }

    input:focus {
        border-color: #68785d;
        outline: 2px solid rgb(104 120 93 / 18%);
    }

    input:disabled {
        background: #f4f4f1;
    }

    /* ===== BOTÓN PRINCIPAL ===== */
    .boton-principal {
        min-height: 49px;
        margin-top: 4px;
        padding: 12px 16px;
        border: 0;
        border-radius: 9px;
        background: #68785d;
        color: #ffffff;
        font: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: background 160ms ease;
    }

    .boton-principal:hover:not(:disabled) {
        background: #526348;
    }

    button:disabled {
        cursor: wait;
        opacity: 0.7;
    }

    /* ===== RECUPERACIÓN DE CONTRASEÑA ===== */
    .boton-recuperar {
        display: block;
        margin: 18px auto 0;
        padding: 6px;
        border: 0;
        background: transparent;
        color: #526348;
        font: inherit;
        font-size: 13px;
        cursor: pointer;
    }

    .boton-recuperar:hover:not(:disabled) {
        text-decoration: underline;
    }

    /* ===== MENSAJES DEL FORMULARIO ===== */
    .mensaje {
        margin: 0;
        font-size: 13px;
        line-height: 1.5;
    }

    .error {
        color: #a12e2e;
    }

    .correcto {
        color: #356b42;
    }

    /* ===== AVISO DE PRIVACIDAD ===== */
    .nota-privacidad {
        margin: 30px 0 0;
        padding-top: 20px;
        border-top: 1px solid #eeeae3;
        color: #777a72;
        font-size: 11px;
        line-height: 1.6;
        text-align: center;
    }

    /* ===== ADAPTACIÓN A MÓVILES ===== */
    @media (max-width: 480px) {
        .login-card {
            padding: 28px 22px;
        }
    }
</style>