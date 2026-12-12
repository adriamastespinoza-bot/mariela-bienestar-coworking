
<script lang="ts">
    const anioActual = new Date().getFullYear();

    // Referencias a las cinco ventanas emergentes
    let modalContacto: HTMLDialogElement | undefined;
    let modalUbicacion: HTMLDialogElement | undefined;
    let modalAvisoLegal: HTMLDialogElement | undefined;
    let modalPrivacidad: HTMLDialogElement | undefined;
    let modalCookies: HTMLDialogElement | undefined;

    // Abrir ventanas
    function abrirContacto() {
        modalContacto?.showModal();
    }

    function abrirUbicacion() {
        modalUbicacion?.showModal();
    }

    function abrirAvisoLegal() {
        modalAvisoLegal?.showModal();
    }

    function abrirPrivacidad() {
        modalPrivacidad?.showModal();
    }

    function abrirCookies() {
        modalCookies?.showModal();
    }

    // Cerrar al pulsar el fondo de la ventana
    function cerrarAlPulsarFondo(
        evento: MouseEvent,
        modal: HTMLDialogElement | undefined
    ) {
        if (evento.target === evento.currentTarget) {
            modal?.close();
        }
    }
</script>

<footer class="pie-pagina">
    <div class="pie-pagina__contenido">

        <!-- ===== MARCA ===== -->
        <section class="marca-footer" aria-label="BienEstar Patraix">
            <a class="marca-footer__logo" href="/" aria-label="Ir al inicio">
                <img
                    class="marca-footer__simbolo"
                    src="/imagenes/logo.webp"
                    alt="Logo de BienEstar Patraix"
                    width="106"
                    height="78"
                />
            </a>

            <p class="marca-footer__descripcion">
                Trabaja en armonía, crece en bienestar.
                Un espacio profesional donde puedes centrarte
                en cuidar de las personas.
            </p>
        </section>

        <!-- ===== UBICACIÓN Y CONTACTO ===== -->
        <section class="ubicacion_footer">
            <h2>Encuéntranos</h2>

            <p class="footer__texto-destacado">
                Patraix, Valencia
            </p>

            <p>
                Calle Assagador de les Monges 3,
                46018 Valencia.
            </p>

            <div class="footer__acciones">
                <button
                    class="footer__boton"
                    type="button"
                    onclick={abrirUbicacion}
                >
                    <span aria-hidden="true">⌖</span>
                    Cómo llegar
                </button>

                <button
                    class="footer__boton"
                    type="button"
                    onclick={abrirContacto}
                >
                    <span aria-hidden="true">✉</span>
                    Contactar
                </button>
            </div>
        </section>

        <!-- ===== NAVEGACIÓN ===== -->
        <nav
            class="navegacion-footer"
            aria-label="Enlaces del pie de página"
        >
            <h2>Explora</h2>

            <a href="/">Inicio</a>
            <a href="/precios">Precios</a>
            <a href="/quienes-somos">Quiénes somos</a>
            <a href="/blog">Blog</a>
            <a href="/fotos">Fotos</a>
        </nav>

    </div>

    <!-- ===== FRANJA INFERIOR ===== -->
    <div class="pie-pagina__inferior">
        <p>
            © {anioActual} BienEstar Patraix.
            Todos los derechos reservados.
        </p>

        <div class="pie-pagina__legales">
            <button type="button" onclick={abrirAvisoLegal}>
                Aviso legal
            </button>

            <button type="button" onclick={abrirPrivacidad}>
                Política de privacidad
            </button>

            <button type="button" onclick={abrirCookies}>
                Política de cookies
            </button>
        </div>
    </div>
</footer>

<!-- =================================================
     MODAL 1: CONTACTO
     ================================================= -->

<dialog
    class="modal-footer"
    bind:this={modalContacto}
    onclick={(evento) => cerrarAlPulsarFondo(evento, modalContacto)}
    aria-labelledby="titulo-modal-contacto"
>
    <div class="modal-footer__contenido">

        <button
            class="modal-footer__cerrar"
            type="button"
            aria-label="Cerrar ventana de contacto"
            onclick={() => modalContacto?.close()}
        >
            ×
        </button>

        <span class="modal-footer__etiqueta">
            BIENESTAR PATRAIX
        </span>

        <h2 id="titulo-modal-contacto">
            Estamos para ayudarte.
        </h2>

        <p class="modal-footer__descripcion">
            ¿Quieres conocer nuestras instalaciones o consultar
            las opciones disponibles? Ponte en contacto con nosotros.
        </p>

        <div class="modal-footer__opciones">

            <a
                class="modal-footer__opcion"
                href="https://wa.me/34622189045?text=Hola%2C%20me%20gustar%C3%ADa%20obtener%20informaci%C3%B3n%20sobre%20BienEstar%20Patraix."
                target="_blank"
                rel="noopener noreferrer"
            >
                <span class="modal-footer__icono" aria-hidden="true">
                    ◉
                </span>

                <span class="modal-footer__opcion-texto">
                    <strong>WhatsApp</strong>
                    <small>+34 622 18 90 45</small>
                </span>

                <span class="modal-footer__flecha" aria-hidden="true">
                    ↗
                </span>
            </a>

            <a
                class="modal-footer__opcion"
                href="https://www.instagram.com/bienestarpatraix/"
                target="_blank"
                rel="noopener noreferrer"
            >
                <span class="modal-footer__icono" aria-hidden="true">
                    ◎
                </span>

                <span class="modal-footer__opcion-texto">
                    <strong>Instagram</strong>
                    <small>@bienestarpatraix</small>
                </span>

                <span class="modal-footer__flecha" aria-hidden="true">
                    ↗
                </span>
            </a>

        </div>

        <p class="modal-footer__nota">
            Será un placer atenderte.
        </p>

    </div>
</dialog>

<!-- =================================================
     MODAL 2: UBICACIÓN
     ================================================= -->

<dialog
    class="modal-footer"
    bind:this={modalUbicacion}
    onclick={(evento) => cerrarAlPulsarFondo(evento, modalUbicacion)}
    aria-labelledby="titulo-modal-ubicacion"
>
    <div class="modal-footer__contenido">

        <button
            class="modal-footer__cerrar"
            type="button"
            aria-label="Cerrar ventana de ubicación"
            onclick={() => modalUbicacion?.close()}
        >
            ×
        </button>

        <span class="modal-footer__etiqueta">
            NUESTRA UBICACIÓN
        </span>

        <h2 id="titulo-modal-ubicacion">
            Ven a conocernos.
        </h2>

        <p class="modal-footer__descripcion">
            Estamos en el barrio de Patraix, Valencia,
            en un espacio pensado para profesionales del bienestar.
        </p>

        <div class="modal-footer__direccion">

            <span class="modal-footer__icono" aria-hidden="true">
                ⌖
            </span>

            <div>
                <strong>BienEstar Patraix</strong>

                <p>
                    Calle Assagador de les Monges 3<br />
                    46018 Patraix, Valencia, España
                </p>
            </div>

        </div>

        <a
            class="modal-footer__mapa"
            href="https://www.google.com/maps/search/?api=1&query=Calle%20Assagador%20de%20les%20Monges%203%2C%2046018%20Valencia"
            target="_blank"
            rel="noopener noreferrer"
        >
            Abrir en Google Maps
            <span aria-hidden="true">↗</span>
        </a>

    </div>
</dialog>

<!-- =================================================
     MODAL 3: AVISO LEGAL
     ================================================= -->

<dialog
    class="modal-footer modal-footer--legal"
    bind:this={modalAvisoLegal}
    onclick={(evento) => cerrarAlPulsarFondo(evento, modalAvisoLegal)}
    aria-labelledby="titulo-aviso-legal"
>
    <div class="modal-footer__contenido">

        <button
            class="modal-footer__cerrar"
            type="button"
            aria-label="Cerrar aviso legal"
            onclick={() => modalAvisoLegal?.close()}
        >
            ×
        </button>

        <span class="modal-footer__etiqueta">
            INFORMACIÓN LEGAL
        </span>

        <h2 id="titulo-aviso-legal">
            Aviso legal
        </h2>

        <div class="legal-texto">

            <h3>1. Titular del sitio web</h3>

            <p>
                Titular o razón social:
                <strong>[Completar nombre del titular]</strong>.
                <br />
                NIF/CIF:
                <strong>[Completar identificación fiscal]</strong>.
                <br />
                Domicilio:
                <strong>[Completar domicilio legal]</strong>.
                <br />
                Correo electrónico:
                <strong>[Completar correo de contacto]</strong>.
            </p>

            <h3>2. Finalidad del sitio web</h3>

            <p>
                Este sitio web ofrece información sobre BienEstar Patraix,
                sus instalaciones y los servicios y modalidades de alquiler
                de espacios destinados a profesionales del bienestar.
            </p>

            <h3>3. Condiciones de uso</h3>

            <p>
                La persona visitante se compromete a utilizar esta web
                de forma responsable y conforme a la legislación vigente,
                evitando cualquier actuación que pueda perjudicar
                su funcionamiento.
            </p>

            <h3>4. Propiedad intelectual</h3>

            <p>
                Los contenidos, fotografías, diseños y demás elementos
                de esta web están protegidos por la normativa aplicable.
                No podrán reproducirse o utilizarse sin autorización
                de sus titulares cuando esta sea necesaria.
            </p>

            <h3>5. Responsabilidad</h3>

            <p>
                BienEstar Patraix procurará mantener la información
                actualizada, sin garantizar la ausencia absoluta
                de errores o interrupciones del servicio.
            </p>

        </div>
    </div>
</dialog>

<!-- =================================================
     MODAL 4: POLÍTICA DE PRIVACIDAD
     ================================================= -->

<dialog
    class="modal-footer modal-footer--legal"
    bind:this={modalPrivacidad}
    onclick={(evento) => cerrarAlPulsarFondo(evento, modalPrivacidad)}
    aria-labelledby="titulo-privacidad"
>
    <div class="modal-footer__contenido">

        <button
            class="modal-footer__cerrar"
            type="button"
            aria-label="Cerrar política de privacidad"
            onclick={() => modalPrivacidad?.close()}
        >
            ×
        </button>

        <span class="modal-footer__etiqueta">
            PROTECCIÓN DE DATOS
        </span>

        <h2 id="titulo-privacidad">
            Política de privacidad
        </h2>

        <div class="legal-texto">

            <h3>1. Responsable del tratamiento</h3>

            <p>
                Responsable:
                <strong>[Completar nombre o razón social]</strong>.
                <br />
                NIF/CIF:
                <strong>[Completar identificación fiscal]</strong>.
                <br />
                Correo electrónico:
                <strong>[Completar correo de contacto]</strong>.
                <br />
                Domicilio:
                <strong>[Completar domicilio legal]</strong>.
            </p>

            <h3>2. Datos personales</h3>

            <p>
                Se podrán tratar los datos que las personas faciliten
                voluntariamente mediante los canales de contacto
                disponibles, así como los datos técnicos necesarios
                para el funcionamiento y la seguridad del sitio web.
            </p>

            <h3>3. Finalidad del tratamiento</h3>

            <p>
                Los datos podrán utilizarse para atender consultas,
                facilitar información sobre los servicios, gestionar
                solicitudes y administrar el acceso autorizado
                al panel privado.
            </p>

            <h3>4. Proveedores tecnológicos</h3>

            <p>
                La web utiliza servicios tecnológicos de terceros,
                incluido Firebase, para determinadas funciones
                de autenticación y gestión de datos.
                Estos proveedores intervienen conforme a las
                condiciones y garantías que correspondan.
            </p>

            <h3>5. Conservación de los datos</h3>

            <p>
                Los datos se conservarán durante el tiempo necesario
                para cumplir las finalidades correspondientes
                y las obligaciones legales aplicables.
            </p>

            <h3>6. Derechos de las personas</h3>

            <p>
                Cuando corresponda, se podrán ejercer los derechos
                de acceso, rectificación, supresión, oposición,
                limitación y portabilidad mediante el contacto
                con la persona responsable.
            </p>

            <p>
                También se puede presentar una reclamación ante
                la Agencia Española de Protección de Datos (AEPD).
            </p>

        </div>
    </div>
</dialog>

<!-- =================================================
     MODAL 5: POLÍTICA DE COOKIES
     ================================================= -->

<dialog
    class="modal-footer modal-footer--legal"
    bind:this={modalCookies}
    onclick={(evento) => cerrarAlPulsarFondo(evento, modalCookies)}
    aria-labelledby="titulo-cookies"
>
    <div class="modal-footer__contenido">

        <button
            class="modal-footer__cerrar"
            type="button"
            aria-label="Cerrar política de cookies"
            onclick={() => modalCookies?.close()}
        >
            ×
        </button>

        <span class="modal-footer__etiqueta">
            TECNOLOGÍAS Y ALMACENAMIENTO
        </span>

        <h2 id="titulo-cookies">
            Política de cookies
        </h2>

        <div class="legal-texto">

            <h3>1. ¿Qué son las cookies?</h3>

            <p>
                Las cookies son pequeños archivos que determinados
                sitios web pueden almacenar en el navegador para
                recordar información o facilitar ciertas funciones.
            </p>

            <h3>2. Tecnologías utilizadas en esta web</h3>

            <p>
                En las comprobaciones realizadas durante la navegación
                pública no se detectaron cookies ni datos en Local storage
                o IndexedDB. Sí se observaron dos registros técnicos
                de SvelteKit en Session storage, relacionados con
                la navegación y el estado de la página.
            </p>

            <h3>3. Acceso al panel privado</h3>

            <p>
                El panel de administración utiliza Firebase Authentication
                para gestionar el acceso de la persona autorizada.
                Al iniciar sesión pueden utilizarse mecanismos técnicos
                de almacenamiento del navegador para mantener
                la autenticación.
            </p>

            <h3>4. Servicios de terceros</h3>

            <p>
                Algunos enlaces permiten visitar servicios externos,
                como WhatsApp, Instagram y Google Maps. Cuando la persona
                accede a esos servicios, se aplican sus propias
                políticas de privacidad y cookies.
            </p>

            <h3>5. Actualizaciones</h3>

            <p>
                Esta política deberá actualizarse cuando se incorporen
                nuevas herramientas, servicios de analítica o tecnologías
                que utilicen cookies o almacenamiento en el navegador.
            </p>

        </div>
    </div>
</dialog>

<style>
    /* ==========================================
       PIE DE PÁGINA
       ========================================== */

    .pie-pagina {
        --verde: #68785d;
        --verde-oscuro: #526348;
        --texto: #30352f;
        --texto-suave: #6b6f67;
        --fondo: #efede6;
        --borde: #dedbd1;

        padding: 56px clamp(22px, 6vw, 80px) 0;
        background: var(--fondo);
        color: var(--texto);
    }

    .pie-pagina,
    .pie-pagina * {
        box-sizing: border-box;
    }

    .pie-pagina__contenido {
        display: grid;
        grid-template-columns: 1.4fr 0.9fr 0.7fr;
        gap: clamp(35px, 6vw, 85px);
        width: 100%;
        max-width: 1240px;
        margin: 0 auto;
        padding-bottom: 46px;
    }

    /* ==========================================
       MARCA Y LOGO
       ========================================== */

    .marca-footer__logo {
        display: inline-flex;
        align-items: center;
        gap: 13px;
        color: var(--texto);
        text-decoration: none;
    }

    .marca-footer__simbolo {
        display: block;
        width: 106px;
        height: 78px;
        max-width: 100%;
        flex-shrink: 0;
        object-fit: contain;
        object-position: left center;
    }

    .marca-footer__descripcion {
        max-width: 340px;
        margin: 22px 0 0;
        color: var(--texto-suave);
        font-size: 14px;
        line-height: 1.9;
    }

    /* ==========================================
       TÍTULOS Y UBICACIÓN
       ========================================== */

    .ubicacion_footer h2,
    .navegacion-footer h2 {
        margin: 5px 0 22px;
        color: var(--texto);
        font-family: Georgia, "Times New Roman", serif;
        font-size: 21px;
        font-weight: 500;
    }

    .ubicacion_footer p {
        margin: 0 0 12px;
        color: var(--texto-suave);
        font-size: 13px;
        line-height: 1.9;
    }

    .ubicacion_footer .footer__texto-destacado {
        color: var(--verde-oscuro);
        font-size: 15px;
        font-weight: 600;
    }

    /* ==========================================
       BOTONES DE CONTACTO Y UBICACIÓN
       ========================================== */

    .footer__acciones {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-top: 20px;
    }

    .footer__boton {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-height: 40px;
        padding: 10px 14px;
        border: 1px solid var(--verde);
        border-radius: 5px;
        background: transparent;
        color: var(--verde-oscuro);
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition:
            background 180ms ease,
            color 180ms ease,
            transform 180ms ease;
    }

    .footer__boton:hover {
        background: var(--verde);
        color: white;
        transform: translateY(-2px);
    }

    /* ==========================================
       NAVEGACIÓN
       ========================================== */

    .navegacion-footer {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
    }

    .navegacion-footer a,
    .pie-pagina__inferior a {
        color: var(--texto-suave);
        font-size: 13px;
        line-height: 1.7;
        text-decoration: none;
        transition: color 160ms ease;
    }

    .navegacion-footer a {
        margin-bottom: 10px;
    }

    .navegacion-footer a:hover,
    .pie-pagina__inferior a:hover {
        color: var(--verde-oscuro);
        text-decoration: underline;
        text-underline-offset: 4px;
    }

    /* ==========================================
       FRANJA INFERIOR Y ENLACES LEGALES
       ========================================== */

    .pie-pagina__inferior {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 15px;
        max-width: 1240px;
        margin: 0 auto;
        padding: 22px 0;
        border-top: 1px solid var(--borde);
    }

    .pie-pagina__inferior p {
        margin: 0;
        color: var(--texto-suave);
        font-size: 11px;
        line-height: 1.7;
    }

    .pie-pagina__legales {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 18px;
    }

    .pie-pagina__legales button {
        padding: 0;
        border: 0;
        background: transparent;
        color: var(--texto-suave);
        font-family: inherit;
        font-size: 11px;
        cursor: pointer;
        transition: color 180ms ease;
    }

    .pie-pagina__legales button:hover {
        color: var(--verde-oscuro);
        text-decoration: underline;
        text-underline-offset: 4px;
    }

    /* ==========================================
       VENTANAS MODALES
       ========================================== */

    .modal-footer {
        position: fixed;
        inset: 0;
        width: min(500px, calc(100% - 32px));
        max-width: 500px;
        max-height: min(85vh, 700px);
        margin: auto;
        padding: 0;
        overflow: auto;
        border: 0;
        border-radius: 12px;
        background: #faf9f5;
        color: var(--texto);
    }

    .modal-footer::backdrop {
        background: rgb(35 40 33 / 55%);
        backdrop-filter: blur(3px);
        -webkit-backdrop-filter: blur(3px);
    }

    .modal-footer__contenido {
        position: relative;
        padding: 42px clamp(24px, 6vw, 38px);
        border: 1px solid #e4e0d5;
        border-radius: 12px;
        background: #faf9f5;
        box-shadow: 0 20px 65px rgb(0 0 0 / 15%);
        animation: modalEntrada 220ms ease both;
    }

    .modal-footer--legal {
        width: min(620px, calc(100% - 32px));
        max-width: 620px;
    }

    @keyframes modalEntrada {
        from {
            opacity: 0;
            transform: translateY(12px) scale(0.98);
        }

        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }

    .modal-footer__cerrar {
        position: absolute;
        top: 14px;
        right: 16px;
        display: grid;
        width: 36px;
        height: 36px;
        place-items: center;
        border: 1px solid var(--borde);
        border-radius: 50%;
        background: transparent;
        color: var(--texto-suave);
        font-family: Arial, sans-serif;
        font-size: 25px;
        line-height: 1;
        cursor: pointer;
        transition:
            background 180ms ease,
            color 180ms ease;
    }

    .modal-footer__cerrar:hover {
        background: var(--verde);
        color: white;
    }

    .modal-footer__etiqueta {
        display: block;
        margin-bottom: 13px;
        color: var(--verde);
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 2px;
    }

    .modal-footer__contenido h2 {
        margin: 0 32px 15px 0;
        color: var(--texto);
        font-family: Georgia, "Times New Roman", serif;
        font-size: clamp(25px, 5vw, 32px);
        font-weight: 500;
        line-height: 1.25;
    }

    .modal-footer__descripcion {
        margin: 0 0 25px;
        color: var(--texto-suave);
        font-size: 13px;
        line-height: 1.9;
    }

    /* ==========================================
       OPCIONES DE CONTACTO
       ========================================== */

    .modal-footer__opciones {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .modal-footer__opcion {
        display: flex;
        align-items: center;
        gap: 14px;
        min-height: 76px;
        padding: 14px;
        border: 1px solid var(--borde);
        border-radius: 8px;
        background: #fffefa;
        color: var(--texto);
        text-decoration: none;
        transition:
            border-color 180ms ease,
            transform 180ms ease,
            background 180ms ease;
    }

    .modal-footer__opcion:hover {
        border-color: var(--verde);
        background: #f1f2eb;
        transform: translateY(-2px);
    }

    .modal-footer__icono {
        display: grid;
        width: 43px;
        height: 43px;
        flex-shrink: 0;
        place-items: center;
        border-radius: 50%;
        background: #e8ebdf;
        color: var(--verde-oscuro);
        font-size: 23px;
    }

    .modal-footer__opcion-texto {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 5px;
    }

    .modal-footer__opcion strong,
    .modal-footer__direccion strong {
        color: var(--texto);
        font-size: 14px;
        font-weight: 600;
    }

    .modal-footer__opcion small {
        color: var(--texto-suave);
        font-size: 12px;
    }

    .modal-footer__flecha {
        color: var(--verde);
        font-size: 18px;
    }

    .modal-footer__nota {
        margin: 22px 0 0;
        color: var(--texto-suave);
        font-family: Georgia, "Times New Roman", serif;
        font-size: 14px;
        font-style: italic;
        text-align: center;
    }

    /* ==========================================
       DIRECCIÓN Y MAPA
       ========================================== */

    .modal-footer__direccion {
        display: flex;
        align-items: flex-start;
        gap: 15px;
        margin: 22px 0;
        padding: 19px;
        border: 1px solid var(--borde);
        border-radius: 8px;
        background: #fffefa;
    }

    .modal-footer__direccion p {
        margin: 8px 0 0;
        color: var(--texto-suave);
        font-size: 13px;
        line-height: 1.9;
    }

    .modal-footer__mapa {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        min-height: 48px;
        padding: 12px 18px;
        border: 1px solid var(--verde);
        border-radius: 5px;
        background: var(--verde);
        color: white;
        font-size: 13px;
        font-weight: 600;
        text-align: center;
        text-decoration: none;
        transition: background 180ms ease;
    }

    .modal-footer__mapa:hover {
        background: var(--verde-oscuro);
    }

    .modal-footer__mapa span {
        font-size: 17px;
    }

    /* ==========================================
       TEXTO LEGAL
       ========================================== */

    .legal-texto {
        color: var(--texto-suave);
        font-size: 13px;
        line-height: 1.85;
        overflow-wrap: anywhere;
    }

    .legal-texto h3 {
        margin: 23px 0 7px;
        color: var(--verde-oscuro);
        font-family: Georgia, "Times New Roman", serif;
        font-size: 16px;
        font-weight: 600;
    }

    .legal-texto h3:first-child {
        margin-top: 5px;
    }

    .legal-texto p {
        margin: 0 0 14px;
    }

    .legal-texto strong {
        color: var(--texto);
        font-weight: 600;
    }

    /* ==========================================
       ESTADOS DE FOCO
       ========================================== */

    .footer__boton:focus-visible,
    .pie-pagina__legales button:focus-visible,
    .navegacion-footer a:focus-visible,
    .modal-footer__cerrar:focus-visible,
    .modal-footer__opcion:focus-visible,
    .modal-footer__mapa:focus-visible {
        outline: 2px solid var(--verde-oscuro);
        outline-offset: 4px;
    }

    /* ==========================================
       TABLETS
       ========================================== */

    @media (max-width: 800px) {
        .pie-pagina {
            padding: 42px 28px 0;
        }

        .pie-pagina__contenido {
            grid-template-columns: 1fr 1fr;
            gap: 35px;
        }

        .marca-footer {
            grid-column: 1 / -1;
        }

        .marca-footer__descripcion {
            max-width: 440px;
        }
    }

    /* ==========================================
       MÓVILES
       ========================================== */

    @media (max-width: 520px) {
        .pie-pagina {
            padding: 35px 20px 0;
        }

        .pie-pagina__contenido {
            grid-template-columns: 1fr;
            gap: 30px;
            padding-bottom: 32px;
        }

        .marca-footer {
            grid-column: auto;
        }

        .marca-footer__simbolo {
            width: 106px;
            height: 72px;
        }

        .ubicacion_footer h2,
        .navegacion-footer h2 {
            margin-bottom: 15px;
            font-size: 20px;
        }

        .navegacion-footer a {
            margin-bottom: 11px;
        }

        .pie-pagina__inferior {
            align-items: flex-start;
            flex-direction: column;
            gap: 14px;
            padding: 18px 0;
        }

        .pie-pagina__legales {
            align-items: flex-start;
            gap: 12px 16px;
        }

        .modal-footer {
            width: calc(100% - 24px);
        }

        .modal-footer__contenido {
            padding: 38px 23px 28px;
        }
    }

    /* ==========================================
       ACCESIBILIDAD
       ========================================== */

    @media (prefers-reduced-motion: reduce) {
        .navegacion-footer a,
        .pie-pagina__inferior a,
        .footer__boton,
        .modal-footer__contenido,
        .modal-footer__opcion,
        .modal-footer__cerrar,
        .modal-footer__mapa,
        .pie-pagina__legales button {
            animation: none;
            transition: none;
        }
    }

    /* ==========================================
   FRANJA LEGAL: ESPACIO PARA WHATSAPP
   ========================================== */

.pie-pagina__inferior {
    justify-content: flex-start;
    align-items: flex-start;
    padding-right: 100px;
    gap: 16px 24px;
}

.pie-pagina__legales {
    justify-content: flex-start;
    margin-left: 0;
    max-width: 100%;
}

/* Móviles */
@media (max-width: 520px) {
    .pie-pagina__inferior {
        align-items: flex-start;
        padding-right: 85px;
    }

    .pie-pagina__legales {
        justify-content: flex-start;
        gap: 12px 16px;
    }
}
</style>

