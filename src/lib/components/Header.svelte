
<script lang="ts">
    // ===== ESTADO DEL MENÚ PARA MÓVILES =====
    let menuAbierto = $state(false);

    function cerrarMenu() {
        menuAbierto = false;
    }
</script>

<header class="cabecera">
    <div class="cabecera__interior">

        <!-- ===== LOGO Y MARCA ===== -->
        <a
            class="marca"
            href="/"
            aria-label="BienEstar Patraix, página de inicio"
            onclick={cerrarMenu}
        >
            <img
                class="marca__simbolo"
                src="/imagenes/logo.webp"
                alt="Logo de BienEstar Patraix"
            />

            <span class="marca__texto">
                <strong>BIENESTAR</strong>
                <span>PATRAIX · VALENCIA</span>
            </span>
        </a>

        <!-- ===== BOTÓN DEL MENÚ MÓVIL ===== -->
        <button
            class="boton-menu"
            type="button"
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuAbierto}
            aria-controls="navegacion-principal"
            onclick={() => (menuAbierto = !menuAbierto)}
        >
            <span class:linea--primera={menuAbierto}></span>
            <span class:linea--segunda={menuAbierto}></span>
            <span class:linea--tercera={menuAbierto}></span>
        </button>

        <!-- ===== NAVEGACIÓN PRINCIPAL ===== -->
        <nav
            id="navegacion-principal"
            class="navegacion"
            class:abierta={menuAbierto}
            aria-label="Navegación principal"
        >
            <a href="/" onclick={cerrarMenu}>Inicio</a>
            <a href="/precios" onclick={cerrarMenu}>Precios</a>
            <a href="/quienes-somos" onclick={cerrarMenu}>Quiénes somos</a>
            <a href="/blog" onclick={cerrarMenu}>Blog</a>
            <a href="/fotos" onclick={cerrarMenu}>Fotos</a>
        </nav>

    </div>
</header>

<style>
    /* ==========================================
       CABECERA GENERAL
       ========================================== */

    .cabecera {
        position: sticky;
        top: 0;
        z-index: 100;
        width: 100%;
        background: rgb(250 249 245 / 96%);
        border-bottom: 1px solid #e7e3d9;
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
    }

    .cabecera,
    .cabecera * {
        box-sizing: border-box;
    }

    .cabecera__interior {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 36px;
        width: 100%;
        max-width: 1440px;
        min-height: 94px;
        margin: 0 auto;
        padding: 15px clamp(22px, 5vw, 76px);
    }

    /* ==========================================
       MARCA Y LOGO
       ========================================== */

    .marca {
        display: inline-flex;
        align-items: center;
        gap: 13px;
        flex-shrink: 0;
        color: #30352f;
        text-decoration: none;
    }

    .marca__simbolo {
        display: block;
        width: 86px;
        height: 58px;
        max-width: 100%;
        object-fit: contain;
        object-position: center;
        flex-shrink: 0;
        transition: transform 180ms ease;
    }

    .marca:hover .marca__simbolo {
        transform: scale(1.04);
    }

    .marca__texto {
        display: flex;
        flex-direction: column;
        gap: 5px;
    }

    .marca__texto strong {
        font-family: Georgia, "Times New Roman", serif;
        font-size: 16px;
        font-weight: 600;
        letter-spacing: 2.2px;
        line-height: 1.2;
    }

    .marca__texto > span {
        color: #68785d;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 2px;
        line-height: 1.3;
    }

    /* ==========================================
       NAVEGACIÓN DE ESCRITORIO
       ========================================== */

    .navegacion {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: clamp(18px, 2.5vw, 36px);
    }

    .navegacion a {
        position: relative;
        display: inline-flex;
        align-items: center;
        min-height: 42px;
        color: #4d5149;
        font-size: 13px;
        font-weight: 500;
        letter-spacing: 0.15px;
        text-decoration: none;
        white-space: nowrap;
        transition: color 180ms ease;
    }

    /* Línea sutil al pasar el ratón */
    .navegacion a::after {
        position: absolute;
        right: 0;
        bottom: 3px;
        left: 0;
        height: 1px;
        background: #68785d;
        content: "";
        transform: scaleX(0);
        transform-origin: left;
        transition: transform 180ms ease;
    }

    .navegacion a:hover {
        color: #526348;
    }

    .navegacion a:hover::after {
        transform: scaleX(1);
    }

    .navegacion a:focus-visible,
    .marca:focus-visible,
    .boton-menu:focus-visible {
        outline: 2px solid #68785d;
        outline-offset: 5px;
        border-radius: 3px;
    }

    /* ==========================================
       BOTÓN DEL MENÚ MÓVIL
       ========================================== */

    .boton-menu {
        display: none;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 5px;
        width: 44px;
        height: 44px;
        padding: 9px;
        border: 1px solid #deded5;
        border-radius: 8px;
        background: transparent;
        cursor: pointer;
    }

    .boton-menu span {
        display: block;
        width: 21px;
        height: 1.5px;
        border-radius: 2px;
        background: #526348;
        transition:
            transform 180ms ease,
            opacity 180ms ease;
    }

    /* Animación de hamburguesa a X */
    .boton-menu .linea--primera {
        transform: translateY(6.5px) rotate(45deg);
    }

    .boton-menu .linea--segunda {
        opacity: 0;
    }

    .boton-menu .linea--tercera {
        transform: translateY(-6.5px) rotate(-45deg);
    }

    /* ==========================================
       DISEÑO RESPONSIVE PARA MÓVILES
       ========================================== */

    @media (max-width: 850px) {
        .cabecera__interior {
            position: relative;
            min-height: 78px;
            padding: 12px 20px;
        }

        .marca__simbolo {
            width: 70px;
            height: 48px;
        }

        .marca__texto strong {
            font-size: 14px;
            letter-spacing: 1.7px;
        }

        .marca__texto > span {
            font-size: 8px;
            letter-spacing: 1.5px;
        }

        .boton-menu {
            display: flex;
            flex-shrink: 0;
        }

        /* Menú cerrado por defecto */
        .navegacion {
            position: absolute;
            top: calc(100% + 1px);
            right: 0;
            left: 0;
            display: none;
            align-items: stretch;
            gap: 0;
            padding: 10px 20px 18px;
            border-bottom: 1px solid #e7e3d9;
            background: #faf9f5;
            box-shadow: 0 14px 25px rgb(48 53 47 / 7%);
        }

        /* Menú visible al pulsar el botón */
        .navegacion.abierta {
            display: flex;
            flex-direction: column;
        }

        .navegacion a {
            min-height: 48px;
            padding: 10px 4px;
            border-bottom: 1px solid #eeece5;
            font-size: 14px;
        }

        .navegacion a:last-child {
            border-bottom: 0;
        }

        .navegacion a::after {
            display: none;
        }
    }

    /* ==========================================
       MÓVILES PEQUEÑOS
       ========================================== */

    @media (max-width: 380px) {
        .cabecera__interior {
            gap: 10px;
            padding-right: 14px;
            padding-left: 14px;
        }

        .marca {
            gap: 9px;
        }

        .marca__simbolo {
            width: 60px;
            height: 42px;
        }

        .marca__texto strong {
            font-size: 12px;
            letter-spacing: 1.2px;
        }

        .marca__texto > span {
            font-size: 7px;
            letter-spacing: 1px;
        }
    }

    /* ==========================================
       ACCESIBILIDAD: REDUCIR ANIMACIONES
       ========================================== */

    @media (prefers-reduced-motion: reduce) {
        .marca__simbolo,
        .navegacion a,
        .navegacion a::after,
        .boton-menu span {
            transition: none;
        }
    }
</style>
