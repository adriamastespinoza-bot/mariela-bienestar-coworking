<svelte:head>
    <title>Quiénes somos | BienEstar Patraix</title>
    <meta
        name="description"
        content="Descubre la filosofía de BienEstar Patraix: un espacio profesional, tranquilo y seguro para profesionales de la salud y el bienestar en Valencia."
    />
    <meta name="robots" content="index, follow" />
    <meta property="og:title" content="Quiénes somos | BienEstar Patraix" />
    <meta
        property="og:description"
        content="Cuidamos el espacio para que tú puedas cuidar de las personas."
    />
    <meta property="og:type" content="website" />
</svelte:head>

<main class="quienes">
    <div class="quienes__contenedor">

        <!-- ===== SECCIÓN 1: PRESENTACIÓN ===== -->
        <section
            class="presentacion"
            aria-labelledby="titulo-presentacion"
        >
            <div class="presentacion__texto">
                <span class="etiqueta">
                    BIENESTAR PATRAIX
                </span>

                <h1 id="titulo-presentacion">
                    Un espacio donde solo tienes que preocuparte
                    <span>por tu cliente.</span>
                </h1>

                <p class="presentacion__descripcion">
                    En BienEstar Patraix creamos un entorno profesional,
                    tranquilo y seguro para que puedas desarrollar tu
                    actividad con confianza y ofrecer a tus clientes o
                    pacientes una experiencia agradable desde el primer
                    momento.
                </p>

                <div class="presentacion__detalle">
                    <span class="detalle__linea"></span>
                    <p>
                        Trabaja en armonía, crece en bienestar.
                    </p>
                </div>
            </div>

            <div class="presentacion__imagen">
                <img
                    src="/imagenes/mariela.webp"
                    alt="Entrada de BienEstar Patraix, un espacio tranquilo y acogedor para profesionales de la salud"
                    fetchpriority="high"
                />

                <div class="imagen__mensaje">
                    <span class="imagen__punto"></span>
                    <div>
                        <h2>Un entorno pensado para ti</h2>
                        <p>
                            Privacidad, tranquilidad y profesionalidad.
                        </p>
                    </div>
                </div>
            </div>
        </section>


        <!-- ===== SECCIÓN 2: NUESTRA FILOSOFÍA ===== -->
        <section
            class="filosofia"
            aria-labelledby="titulo-filosofia"
        >
            <div class="filosofia__etiqueta">
                <span class="etiqueta">NUESTRA FILOSOFÍA</span>
                <span class="filosofia__numero">01 / 03</span>
            </div>

            <div class="filosofia__contenido">
                <h2 id="titulo-filosofia">
                    Cuidamos el espacio para que tú puedas
                    <span>cuidar de las personas.</span>
                </h2>

                <p>
                    Nos encargamos de cuidar cada detalle del entorno para
                    que no tengas que preocuparte por lo que ocurre alrededor
                    de tu consulta. Queremos que puedas centrarte en lo
                    realmente importante: atender a tu cliente o paciente
                    y cuidar de su bienestar con total tranquilidad.
                </p>
            </div>
        </section>


        <!-- ===== SECCIÓN 3: PILARES FUNDAMENTALES ===== -->
        <section
            class="valores"
            aria-labelledby="titulo-valores"
        >
            <header class="valores__encabezado">
                <span class="etiqueta">PILARES FUNDAMENTALES</span>

                <h2 id="titulo-valores">
                    Valores que definen nuestro compromiso
                </h2>

                <p>
                    Una visión clara orientada a dignificar la práctica de
                    las terapias de la salud y el bienestar en el corazón
                    de Patraix.
                </p>
            </header>

            <div class="valores__rejilla">

                <!-- VALOR 1 -->
                <article class="valor">
                    <div class="valor__numero">01</div>

                    <div class="valor__icono valor__icono--confianza"
                         aria-hidden="true">
                        <svg
                            viewBox="0 0 48 48"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M24 5L39 11V22C39 31 32.5 38 24 43C15.5 38 9 31 9 22V11L24 5Z"
                                stroke="currentColor"
                                stroke-width="1.7"
                                stroke-linejoin="round"
                            />
                            <path
                                d="M17 24L22 29L32 18"
                                stroke="currentColor"
                                stroke-width="1.7"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                    </div>

                    <h3>Confianza</h3>

                    <p>
                        Un entorno pensado para trabajar con tranquilidad,
                        sin sorpresas ni costes ocultos. Nos comprometemos
                        a cuidar el espacio para que puedas concentrarte
                        en tus clientes y pacientes.
                    </p>
                </article>

                <!-- VALOR 2 -->
                <article class="valor">
                    <div class="valor__numero">02</div>

                    <div class="valor__icono valor__icono--privacidad"
                         aria-hidden="true">
                        <svg
                            viewBox="0 0 48 48"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <rect
                                x="9"
                                y="21"
                                width="30"
                                height="22"
                                rx="4"
                                stroke="currentColor"
                                stroke-width="1.7"
                            />
                            <path
                                d="M15 21V15C15 10 19 6 24 6C29 6 33 10 33 15V21"
                                stroke="currentColor"
                                stroke-width="1.7"
                                stroke-linecap="round"
                            />
                            <circle
                                cx="24"
                                cy="31"
                                r="3"
                                stroke="currentColor"
                                stroke-width="1.7"
                            />
                            <path
                                d="M24 34V37"
                                stroke="currentColor"
                                stroke-width="1.7"
                                stroke-linecap="round"
                            />
                        </svg>
                    </div>

                    <h3>Privacidad</h3>

                    <p>
                        Espacios donde tus clientes y pacientes puedan
                        sentirse seguros, acogidos y resguardados, con la
                        intimidad que necesita cada consulta.
                    </p>
                </article>

                <!-- VALOR 3 -->
                <article class="valor">
                    <div class="valor__numero">03</div>

                    <div class="valor__icono valor__icono--bienestar"
                         aria-hidden="true">
                        <svg
                            viewBox="0 0 48 48"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M24 40C15 34 8 27 8 18C8 12 12 8 18 8C21 8 23 10 24 13C25 10 27 8 30 8C36 8 40 12 40 18C40 27 33 34 24 40Z"
                                stroke="currentColor"
                                stroke-width="1.7"
                                stroke-linejoin="round"
                            />
                            <path
                                d="M13 24H19L23 17L28 30L32 24H36"
                                stroke="currentColor"
                                stroke-width="1.7"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                    </div>

                    <h3>Bienestar</h3>

                    <p>
                        Cuidamos el ambiente y la comodidad para favorecer
                        una experiencia agradable tanto para ti como para
                        las personas que confían en tu trabajo.
                    </p>
                </article>

                <!-- VALOR 4 -->
                <article class="valor">
                    <div class="valor__numero">04</div>

                    <div class="valor__icono valor__icono--profesionalidad"
                         aria-hidden="true">
                        <svg
                            viewBox="0 0 48 48"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M7 18L24 8L41 18"
                                stroke="currentColor"
                                stroke-width="1.7"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                            <path
                                d="M11 20H37M9 39H39M13 22V36M21 22V36M29 22V36M37 22V36"
                                stroke="currentColor"
                                stroke-width="1.7"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                    </div>

                    <h3>Profesionalidad</h3>

                    <p>
                        Espacios preparados para transmitir confianza,
                        seriedad y profesionalidad en cada consulta,
                        cuidando la experiencia de quienes te visitan.
                    </p>
                </article>

            </div>
        </section>


        <!-- ===== SECCIÓN 4: NUESTRO COMPROMISO ===== -->
        <section
            class="compromiso"
            aria-labelledby="titulo-compromiso"
        >
            <div class="compromiso__adorno" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
            </div>

            <div class="compromiso__contenido">
                <span class="etiqueta etiqueta--clara">
                    NUESTRO COMPROMISO
                </span>

                <h2 id="titulo-compromiso">
                    Tú preocúpate por tu cliente.
                    <span>Nosotros nos encargamos de cada detalle.</span>
                </h2>

                <p>
                    Un refugio de trabajo concebido para que tu energía
                    y tu tiempo estén al cien por cien enfocados en la
                    salud integral de quien confía en ti. Nosotros
                    cuidamos del entorno para que puedas dedicarte
                    a lo que realmente importa.
                </p>
            </div>

            <div class="compromiso__firma" aria-hidden="true">
                <span>B</span>
                <span>BIENESTAR PATRAIX</span>
            </div>
        </section>

    </div>
</main>


<style>
    /* ==========================================
       QUIÉNES SOMOS — ESTILOS GENERALES
       ========================================== */

    .quienes {
        --color-fondo: #f5f3ed;
        --color-blanco: #ffffff;
        --color-texto: #30352f;
        --color-texto-suave: #6b6f67;
        --color-verde: #68785d;
        --color-verde-oscuro: #526348;
        --color-borde: #e3dfd6;
        --radio: 16px;

        background: var(--color-fondo);
        color: var(--color-texto);
        padding: clamp(34px, 5vw, 76px) 24px 80px;
        font-family: inherit;
    }

    .quienes,
    .quienes * {
        box-sizing: border-box;
    }

    .quienes__contenedor {
        width: 100%;
        max-width: 1240px;
        margin: 0 auto;
    }

    .etiqueta {
        display: inline-block;
        margin: 0 0 22px;
        color: var(--color-verde);
        font-family: inherit;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 2.8px;
        line-height: 1.6;
    }


    /* ==========================================
       SECCIÓN 1 — PRESENTACIÓN PRINCIPAL
       ========================================== */

    .presentacion {
        display: grid;
        grid-template-columns: 1.12fr 0.88fr;
        align-items: center;
        gap: clamp(38px, 6vw, 86px);
        padding-bottom: clamp(58px, 8vw, 100px);
    }

    .presentacion__texto {
        max-width: 650px;
    }

    .presentacion h1 {
        margin: 0;
        color: var(--color-texto);
        font-family: Georgia, "Times New Roman", serif;
        font-size: clamp(39px, 5vw, 68px);
        font-weight: 400;
        letter-spacing: -2.2px;
        line-height: 1.09;
        text-wrap: balance;
    }

    .presentacion h1 span {
        display: block;
        color: var(--color-verde);
        font-style: italic;
    }

    .presentacion__descripcion {
        max-width: 620px;
        margin: 28px 0 0;
        color: var(--color-texto-suave);
        font-size: 18px;
        line-height: 1.8;
    }

    .presentacion__detalle {
        display: flex;
        align-items: center;
        gap: 14px;
        margin-top: 32px;
    }

    .detalle__linea {
        display: block;
        width: 42px;
        height: 1px;
        flex-shrink: 0;
        background: var(--color-verde);
    }

    .presentacion__detalle p {
        margin: 0;
        color: var(--color-verde-oscuro);
        font-family: Georgia, "Times New Roman", serif;
        font-size: 20px;
        font-style: italic;
    }

    /* Imagen de presentación */

    .presentacion__imagen {
        position: relative;
        min-width: 0;
        aspect-ratio: 0.88;
        overflow: hidden;
        border-radius: 190px 190px 14px 14px;
        background: #e6e2d9;
        box-shadow: 0 22px 55px rgb(47 52 44 / 10%);
    }

    .presentacion__imagen > img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
    }

    .imagen__mensaje {
        position: absolute;
        right: 16px;
        bottom: 16px;
        left: 16px;
        display: flex;
        align-items: flex-start;
        gap: 13px;
        padding: 20px 21px;
        border: 1px solid rgb(255 255 255 / 75%);
        border-radius: 11px;
        background: rgb(255 255 255 / 94%);
        box-shadow: 0 10px 25px rgb(35 40 31 / 7%);
        backdrop-filter: blur(8px);
    }

    .imagen__punto {
        width: 9px;
        height: 9px;
        flex: 0 0 9px;
        margin-top: 8px;
        border-radius: 50%;
        background: var(--color-verde);
    }

    .imagen__mensaje h2 {
        margin: 0;
        font-family: Georgia, "Times New Roman", serif;
        font-size: 19px;
        font-weight: 600;
        line-height: 1.4;
    }

    .imagen__mensaje p {
        margin: 5px 0 0;
        color: var(--color-texto-suave);
        font-size: 15px;
        line-height: 1.6;
    }


    /* ==========================================
       SECCIÓN 2 — NUESTRA FILOSOFÍA
       ========================================== */

    .filosofia {
        display: grid;
        grid-template-columns: 0.65fr 1.35fr;
        gap: clamp(28px, 5vw, 78px);
        padding: clamp(38px, 5vw, 64px);
        border: 1px solid var(--color-borde);
        border-radius: var(--radio);
        background: var(--color-blanco);
    }

    .filosofia__etiqueta {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: space-between;
        gap: 22px;
    }

    .filosofia__etiqueta .etiqueta {
        margin-bottom: 0;
    }

    .filosofia__numero {
        color: #a1a394;
        font-family: Georgia, "Times New Roman", serif;
        font-size: 14px;
        letter-spacing: 1px;
    }

    .filosofia__contenido h2 {
        max-width: 790px;
        margin: 0;
        font-family: Georgia, "Times New Roman", serif;
        font-size: clamp(30px, 4vw, 49px);
        font-weight: 400;
        letter-spacing: -1.1px;
        line-height: 1.2;
        text-wrap: balance;
    }

    .filosofia__contenido h2 span {
        color: var(--color-verde);
        font-style: italic;
    }

    .filosofia__contenido > p {
        max-width: 720px;
        margin: 25px 0 0;
        color: var(--color-texto-suave);
        font-size: 18px;
        line-height: 1.8;
    }


    /* ==========================================
       SECCIÓN 3 — VALORES Y PILARES
       ========================================== */

    .valores {
        padding: clamp(70px, 9vw, 120px) 0;
    }

    .valores__encabezado {
        max-width: 740px;
        margin-bottom: 40px;
    }

    .valores__encabezado .etiqueta {
        margin-bottom: 16px;
    }

    .valores__encabezado h2 {
        margin: 0;
        font-family: Georgia, "Times New Roman", serif;
        font-size: clamp(34px, 4.5vw, 52px);
        font-weight: 400;
        letter-spacing: -1.3px;
        line-height: 1.17;
        text-wrap: balance;
    }

    .valores__encabezado > p {
        max-width: 680px;
        margin: 20px 0 0;
        color: var(--color-texto-suave);
        font-size: 18px;
        line-height: 1.8;
    }

    .valores__rejilla {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 18px;
    }

    .valor {
        position: relative;
        display: flex;
        min-width: 0;
        flex-direction: column;
        align-items: flex-start;
        padding: 25px 23px 28px;
        border: 1px solid var(--color-borde);
        border-radius: 13px;
        background: var(--color-blanco);
        transition:
            transform 180ms ease,
            box-shadow 180ms ease,
            border-color 180ms ease;
    }

    .valor:hover {
        transform: translateY(-4px);
        border-color: #cbd2c2;
        box-shadow: 0 15px 35px rgb(47 52 44 / 6%);
    }

    .valor__numero {
        align-self: flex-end;
        color: #a4a798;
        font-family: Georgia, "Times New Roman", serif;
        font-size: 13px;
    }

    .valor__icono {
        display: grid;
        width: 62px;
        height: 62px;
        place-items: center;
        margin: 6px 0 24px;
        border-radius: 50%;
        background: #eef0e9;
        color: var(--color-verde-oscuro);
    }

    .valor__icono svg {
        display: block;
        width: 37px;
        height: 37px;
    }

    .valor__icono--privacidad {
        background: #f1eee6;
        color: #81775f;
    }

    .valor__icono--bienestar {
        background: #e9f0eb;
        color: #4f796b;
    }

    .valor__icono--profesionalidad {
        background: #efeee8;
        color: #777b65;
    }

    .valor h3 {
        margin: 0;
        font-family: Georgia, "Times New Roman", serif;
        font-size: 23px;
        font-weight: 500;
        line-height: 1.3;
    }

    .valor p {
        margin: 13px 0 0;
        color: var(--color-texto-suave);
        font-size: 16px;
        line-height: 1.75;
    }


    /* ==========================================
       SECCIÓN 4 — NUESTRO COMPROMISO
       ========================================== */

    .compromiso {
        position: relative;
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: end;
        gap: 30px;
        overflow: hidden;
        padding: clamp(36px, 6vw, 72px);
        border-radius: var(--radio);
        background: var(--color-verde-oscuro);
        color: var(--color-blanco);
    }

    .compromiso__contenido {
        position: relative;
        z-index: 1;
        max-width: 840px;
    }

    .etiqueta--clara {
        color: #d7e0cc;
    }

    .compromiso h2 {
        margin: 0;
        font-family: Georgia, "Times New Roman", serif;
        font-size: clamp(31px, 4.4vw, 53px);
        font-weight: 400;
        letter-spacing: -1px;
        line-height: 1.19;
        text-wrap: balance;
    }

    .compromiso h2 span {
        display: block;
        margin-top: 7px;
        color: #e1e8d8;
        font-style: italic;
    }

    .compromiso__contenido > p {
        max-width: 700px;
        margin: 25px 0 0;
        color: #e2e6dc;
        font-size: 18px;
        line-height: 1.8;
    }

    .compromiso__firma {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        min-width: 100px;
        padding-bottom: 3px;
        color: #dce4d4;
    }

    .compromiso__firma > span:first-child {
        display: grid;
        width: 64px;
        height: 64px;
        place-items: center;
        border: 1px solid rgb(255 255 255 / 45%);
        border-radius: 50%;
        font-family: Georgia, "Times New Roman", serif;
        font-size: 35px;
    }

    .compromiso__firma > span:last-child {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 2px;
        text-align: center;
        white-space: nowrap;
    }

    /* Adorno decorativo sin imágenes adicionales. */
    .compromiso__adorno {
        position: absolute;
        top: -100px;
        right: 12%;
        display: flex;
        gap: 20px;
        opacity: 0.08;
        transform: rotate(35deg);
    }

    .compromiso__adorno span {
        display: block;
        width: 65px;
        height: 360px;
        border: 1px solid white;
        border-radius: 50%;
    }


    /* ==========================================
       ACCESIBILIDAD — REDUCIR ANIMACIONES
       ========================================== */

    @media (prefers-reduced-motion: reduce) {
        .valor {
            transition: none;
        }

        .valor:hover {
            transform: none;
        }
    }


    /* ==========================================
       PC Y TABLET (desde 681px)
       Tamaños de letra pequeños que no tienen
       ajuste propio en móvil. El móvil no cambia.
       ========================================== */

    @media (min-width: 681px) {
        .etiqueta {
            font-size: 13px;
        }

        .filosofia__numero {
            font-size: 15px;
        }

        .valor__numero {
            font-size: 14px;
        }

        .compromiso__firma > span:last-child {
            font-size: 12px;
        }
    }


    /* ==========================================
       PANTALLAS MEDIANAS (1001px a 1199px)
       Con la letra más grande, 4 columnas quedan
       muy estrechas: se usan 2 columnas.
       ========================================== */

    @media (min-width: 1001px) and (max-width: 1199px) {
        .valores__rejilla {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }


    /* ==========================================
       DISEÑO RESPONSIVE — TABLETS
       ========================================== */

    @media (max-width: 1000px) {
        .presentacion {
            grid-template-columns: 1fr 0.82fr;
            gap: 35px;
        }

        .presentacion h1 {
            font-size: clamp(37px, 5.3vw, 54px);
        }

        .valores__rejilla {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .valor {
            padding: 26px;
        }

        .compromiso {
            grid-template-columns: 1fr;
        }

        .compromiso__firma {
            align-items: flex-start;
            margin-top: 10px;
        }
    }


    /* ==========================================
       DISEÑO RESPONSIVE — MÓVILES
       (sin cambios visuales respecto a la versión
       anterior; solo se quitaron tamaños de letra
       que la última regla ya anulaba)
       ========================================== */

    @media (max-width: 680px) {
        .quienes {
            padding: 36px 18px 54px;
        }

        .presentacion {
            grid-template-columns: 1fr;
            gap: 35px;
            padding-bottom: 48px;
        }

        .presentacion h1 {
            font-size: clamp(36px, 10vw, 49px);
            letter-spacing: -1.4px;
        }

        .presentacion__descripcion {
            margin-top: 21px;
        }

        .presentacion__detalle {
            margin-top: 24px;
        }

        .presentacion__imagen {
            width: 100%;
            max-width: 500px;
            aspect-ratio: 1 / 1.05;
            margin: 0 auto;
            border-radius: 170px 170px 12px 12px;
        }

        .imagen__mensaje {
            right: 10px;
            bottom: 10px;
            left: 10px;
            gap: 10px;
            padding: 15px;
        }

        .imagen__mensaje h2 {
            font-size: 15px;
        }

        /* Filosofía */
        .filosofia {
            grid-template-columns: 1fr;
            gap: 27px;
            padding: 27px 23px;
        }

        .filosofia__etiqueta {
            flex-direction: row;
            align-items: center;
            flex-wrap: wrap;
        }

        .filosofia__contenido h2 {
            font-size: clamp(29px, 7.5vw, 39px);
            letter-spacing: -0.7px;
        }

        .filosofia__contenido > p {
            margin-top: 17px;
        }

        /* Valores */
        .valores {
            padding: 60px 0;
        }

        .valores__encabezado {
            margin-bottom: 27px;
        }

        .valores__encabezado h2 {
            font-size: clamp(32px, 8vw, 43px);
            letter-spacing: -0.8px;
        }

        .valores__rejilla {
            grid-template-columns: 1fr;
            gap: 13px;
        }

        .valor {
            display: grid;
            grid-template-columns: 64px minmax(0, 1fr);
            column-gap: 18px;
            align-items: start;
            padding: 22px;
        }

        .valor__numero {
            grid-column: 2;
            grid-row: 1;
            justify-self: end;
        }

        .valor__icono {
            grid-column: 1;
            grid-row: 1 / span 3;
            width: 57px;
            height: 57px;
            margin: 0;
        }

        .valor__icono svg {
            width: 33px;
            height: 33px;
        }

        .valor h3 {
            grid-column: 2;
            grid-row: 2;
            margin-top: 7px;
            font-size: 22px;
        }

        .valor p {
            grid-column: 2;
            grid-row: 3;
            margin-top: 10px;
        }

        /* Compromiso */
        .compromiso {
            gap: 22px;
            padding: 34px 24px;
        }

        .compromiso h2 {
            font-size: clamp(30px, 7.5vw, 41px);
            letter-spacing: -0.7px;
        }

        .compromiso__firma {
            margin-top: 5px;
        }

        /* Todos los párrafos en móvil */
        .quienes p {
            font-size: 16px !important;
            line-height: 1.7 !important;
        }
    }

    /* ==========================================
       TEXTOS MÁS GRANDES EN PC Y TABLET (≥681px)
       Pensado para público adulto. El móvil no cambia.
       ========================================== */

    @media (min-width: 681px) {

        /* Párrafos principales */
        .presentacion__descripcion,
        .filosofia__contenido > p,
        .valores__encabezado > p,
        .compromiso__contenido > p {
            font-size: 20px;
            line-height: 1.8;
        }

        .presentacion__descripcion {
            max-width: 650px;
        }

        .filosofia__contenido > p {
            max-width: 760px;
        }

        .valores__encabezado > p {
            max-width: 720px;
        }

        .compromiso__contenido > p {
            max-width: 740px;
        }

        /* Frase "Trabaja en armonía..." */
        .presentacion__detalle p {
            font-size: 22px;
        }

        /* Tarjeta sobre la foto */
        .imagen__mensaje h2 {
            font-size: 21px;
        }

        .imagen__mensaje p {
            font-size: 17px;
        }

        /* Tarjetas de valores */
        .valor h3 {
            font-size: 25px;
        }

        .valor p {
            font-size: 18px;
            line-height: 1.75;
        }

        /* Etiquetas y números */
        .etiqueta {
            font-size: 14px;
        }

        .filosofia__numero {
            font-size: 16px;
        }

        .valor__numero {
            font-size: 15px;
        }

        .compromiso__firma > span:last-child {
            font-size: 13px;
        }
    }

</style>