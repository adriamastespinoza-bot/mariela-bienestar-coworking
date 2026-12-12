<script lang="ts">
    import { onMount } from 'svelte';
    /* ======================= RESEÑAS ======================= */

    type Resena = {
        id: string;
        nombre: string;
        profesion: string;
        texto: string;
        estrellas: number;
        fecha: number;
    };

    let resenas = $state<Resena[]>([]);
    let cargando = $state(true);
    let errorCarga = $state(false);
    let resenasRef: HTMLElement;
    let resenasSolicitadas = false;

    let nombre = $state('');
    let profesion = $state('');
    let texto = $state('');
    let antispam = $state('');
    let consentimiento = $state(false);

    // Estrellas: la elegida y la que se previsualiza al pasar el ratón.
    let puntuacion = $state(0);
    let hover = $state(0);

    let enviando = $state(false);
    let mensaje = $state<{ texto: string; tipo: 'correcto' | 'error' } | null>(null);

    // Firebase se descarga solo cuando hace falta, no al abrir la página.
    async function cargarFirebase() {
        const [firestore, cliente] = await Promise.all([
            import('firebase/firestore'),
            import('$lib/firebase/client')
        ]);

        return { ...firestore, db: cliente.getFirebaseClient().db };
    }

    // Solo se muestran reseñas aprobadas.
    async function cargarResenas(): Promise<Resena[]> {
        const { db, collection, getDocs, limit, query, where } = await cargarFirebase();

        const consulta = query(
            collection(db, 'resenas'),
            where('aprobada', '==', true),
            limit(30)
        );

        const resultado = await getDocs(consulta);

        return resultado.docs
            .map((documento) => {
                const datos = documento.data();

                return {
                    id: documento.id,
                    nombre: String(datos.nombre ?? 'Visitante'),
                    profesion: String(datos.profesion ?? ''),
                    texto: String(datos.texto ?? ''),
                    estrellas: Math.min(
                        5,
                        Math.max(1, Math.round(Number(datos.estrellas) || 1))
                    ),
                    fecha: datos.createdAt?.toMillis?.() ?? 0
                };
            })
            .filter((resena) => resena.texto.trim().length > 0)
            .sort((a, b) => b.fecha - a.fecha)
            .slice(0, 3);
    }

    async function iniciarCargaResenas() {
        if (resenasSolicitadas) return;

        resenasSolicitadas = true;
        cargando = true;
        errorCarga = false;

        try {
            resenas = await cargarResenas();
        } catch (error) {
            console.error('Error al cargar las reseñas:', error);
            errorCarga = true;
        } finally {
            cargando = false;
        }
    }

    onMount(() => {
        if (!resenasRef) return;

        const observador = new IntersectionObserver(
            (entradas) => {
                if (entradas.some((entrada) => entrada.isIntersecting)) {
                    observador.disconnect();
                    void iniciarCargaResenas();
                }
            },
            {
                rootMargin: '300px 0px',
                threshold: 0
            }
        );

        observador.observe(resenasRef);

        return () => observador.disconnect();
    });

    function mostrarError(texto: string) {
        mensaje = { texto, tipo: 'error' };
    }

    async function enviar(evento: SubmitEvent) {
        evento.preventDefault();
        mensaje = null;

        // Campo trampa: si un bot lo rellena, no se envía nada.
        if (antispam) return;

        const n = nombre.trim();
        const p = profesion.trim();
        const t = texto.trim();

        if (n.length < 2 || n.length > 80) return mostrarError('Escribe un nombre válido.');
        if (p.length > 100)
            return mostrarError('La profesión no puede superar 100 caracteres.');
        if (t.length < 10 || t.length > 1500)
            return mostrarError('La opinión debe tener entre 10 y 1500 caracteres.');
        if (puntuacion < 1 || puntuacion > 5) {
    return mostrarError('Selecciona una valoración de 1 a 5 estrellas.');
        }

        if (!consentimiento)
            return mostrarError(
                'Debes autorizar la publicación de tu opinión para enviarla.'
            );

        enviando = true;

        try {
            const { db, addDoc, collection, serverTimestamp } = await cargarFirebase();

            // Siempre se guarda como pendiente de aprobar.
            await addDoc(collection(db, 'resenas'), {
                nombre: n,
                profesion: p,
                texto: t,
                estrellas: puntuacion,
                aprobada: false,
                createdAt: serverTimestamp()
            });

            nombre = '';
            profesion = '';
            texto = '';
            antispam = '';
            consentimiento = false;
            puntuacion = 0;
            hover = 0;

            mensaje = {
                texto: '¡Gracias por compartir tu experiencia! Tu opinión se revisará antes de publicarse.',
                tipo: 'correcto'
            };
        } catch (e) {
            console.error('Error enviando reseña:', e);
            mostrarError(
                'No se pudo enviar la opinión. Puede que falten permisos de Firestore; inténtalo más tarde.'
            );
        } finally {
            enviando = false;
        }
    }
</script>

<svelte:head>
    <title>Coworking para profesionales de la salud en Patraix, Valencia | BienEstar</title>

    <meta
    name="description"
    content="Alquila cabinas y espacios de coworking en Patraix, Valencia, para psicólogos, terapeutas y otros profesionales de la salud."/>

    <meta name="robots" content="index, follow" />

    <meta
        property="og:title"
        content="Coworking para profesionales de la salud en Patraix, Valencia | BienEstar"
    />

    <meta
        property="og:description"
        content="Cabinas, salas y espacios profesionales por horas en Patraix, Valencia."
    />

    <meta property="og:type" content="website" />

    <meta name="twitter:card" content="summary_large_image" />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
    <link
        href="https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,500;0,600;1,400&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap"
        rel="stylesheet"
    />

<meta
    property="og:image"
    content="https://merry-kangaroo-cdce1c.netlify.app/imagenes/og-image.jpg"
/>

<meta
    name="twitter:image"
    content="https://merry-kangaroo-cdce1c.netlify.app/imagenes/og-image.jpg"
/>

<meta property="og:image:type" content="image/jpeg" />
</svelte:head>

<main>

    <!-- HERO -->
    <section class="imagen_entrada" aria-labelledby="titulo-principal">

        <div>
            <h1 id="titulo-principal">
                Coworking para profesionales de la salud en Patraix, Valencia
            </h1>

            <p>
                Trabaja en armonía, crece en bienestar.
            </p>

            <p>
                Tu centro de coworking especializado para terapeutas,
                psicólogos y profesionales de la salud integrativa en el
                corazón de Patraix, Valencia. Espacios diseñados para el
                sosiego, la intimidad clínica y el crecimiento de tu consulta.
            </p>
        </div>

        <img
            src="/imagenes/local.webp"
            alt="Entrada del centro de coworking BienEstar en Patraix, Valencia"
            fetchpriority="high"
            decoding="async"
        />
        <!-- Tarjeta superpuesta -->
        <div class="targeta_imagen_entrada">

            <h2>Privacidad y confort</h2>

            <p>
                Iluminación serena y acústica óptima.
            </p>

        </div>

    </section>


    <!-- BENEFICIOS -->
    <section aria-labelledby="titulo-beneficios">

        <h2 id="titulo-beneficios">
            Un espacio pensado para tu práctica profesional
        </h2>

        <ul>
            <li>Cabinas totalmente equipadas</li>
            <li>Flexibilidad sin permanencia</li>
            <li>Ubicación céntrica en Patraix, Valencia</li>
        </ul>

    </section>


    <!-- QUIÉNES SOMOS -->
    <section aria-labelledby="titulo-quienes-somos">

        <h2 id="titulo-quienes-somos">
            ¿Quiénes somos?
        </h2>

        <img
            src="/imagenes/mariela.webp"
            alt="Retrato de la responsable de BienEstar Patraix"
            loading="lazy"
            decoding="async"
        />

        <h3>
            Un refugio clínico y holístico creado por y para profesionales de la salud
        </h3>

        <p>
            Nuestra misión es proporcionar un espacio tranquilo, digno y
            sumamente profesional para que psicólogos, terapeutas,
            fisioterapeutas, osteópatas, nutricionistas y facilitadores
            puedan ejercer con plena autonomía.
        </p>

        <p>
            Eliminamos las barreras financieras de los alquileres fijos
            convencionales, fianzas desproporcionadas y gastos de
            mantenimiento. En BienEstar Patraix pagas únicamente por las
            horas que necesitas, en un ambiente que genera confianza
            inmediata en tus pacientes desde el primer minuto que cruzan
            la puerta.
        </p>

    </section>


    <!-- SERVICIOS Y ENTORNO -->
    <section aria-labelledby="titulo-servicios">

        <h2 id="titulo-servicios">
            Diseñado para la serenidad de tu práctica diaria
        </h2>

        <p>
            Cuidamos cada detalle arquitectónico y funcional para que solo
            te preocupes de tus pacientes.
        </p>

        <ul class="servicios">

            <li class="tarjeta_ubicacion">
                <h3>Ubicación privilegiada en Patraix</h3>

                <address>
                    Calle Assagador de les Monges, 3<br />
                    Patraix, Valencia
                </address>
            </li>

            <li class="tarjeta_wifi">
                <h3>Wi-Fi de alta velocidad y teleterapia</h3>

                <p>
                    Conexión de fibra simétrica de grado profesional para
                    consultas telemáticas estables, videoconferencias HD y
                    gestión online sin cortes.
                </p>
            </li>

            <li class="targeta_audio">
                <h3>Personalización musical</h3>
            </li>

            <li class="targeta_coffee">
                <h3>Zona coffee</h3>
            </li>

        </ul>

    </section>


    <!-- RESEÑAS -->
    <section
    class="resenas-inicio"
    aria-labelledby="titulo-resenas"
    bind:this={resenasRef}>
        <div class="resenas-contenedor">

            <header class="resenas-encabezado">
                <span class="resenas-etiqueta">OPINIONES REALES</span>

                <h2 id="titulo-resenas">
                    La experiencia de quienes
                    <span>confían en BienEstar.</span>
                </h2>

                <p>
                    Tu opinión nos ayuda a seguir cuidando cada detalle
                    de nuestro espacio.
                </p>
            </header>

            <!-- Reseñas aprobadas -->
            <div class="resenas-lista" aria-live="polite">
                {#each resenas as resena (resena.id)}
                    <article class="tarjeta-resena">
                        <div
                            class="tarjeta-resena__estrellas"
                            aria-label={`${resena.estrellas} de 5 estrellas`}
                        >
                            {'★'.repeat(resena.estrellas)}{'☆'.repeat(5 - resena.estrellas)}
                        </div>

                        <blockquote>“{resena.texto}”</blockquote>

                        <div class="tarjeta-resena__autor">
                            <span class="tarjeta-resena__avatar" aria-hidden="true">
                                {resena.nombre.trim().charAt(0).toUpperCase() || 'B'}
                            </span>
                            <div>
                                <strong>{resena.nombre}</strong>
                                {#if resena.profesion}
                                    <small>{resena.profesion}</small>
                                {/if}
                            </div>
                        </div>
                    </article>
                {/each}
            </div>

            {#if errorCarga}
                <p class="resenas-vacias">
                    No ha sido posible cargar las opiniones en este momento.
                </p>
            {:else if !cargando && resenas.length === 0}
                <p class="resenas-vacias">
                    Próximamente compartiremos las experiencias de quienes
                    confían en BienEstar Patraix.
                </p>
            {/if}

            <!-- Formulario para enviar una opinión -->
            <div class="resenas-formulario">
                <div class="formulario-encabezado">
                    <span class="resenas-etiqueta">COMPARTE TU EXPERIENCIA</span>
                    <h3>¿Cómo ha sido tu experiencia?</h3>
                    <p>Selecciona tu valoración y cuéntanos tu opinión.</p>
                </div>

                <form class="formulario-resena" onsubmit={enviar}>
                    <div class="campo-resena">
                        <label for="resena-nombre">Tu nombre</label>
                        <input
                            id="resena-nombre"
                            type="text"
                            maxlength="80"
                            autocomplete="name"
                            placeholder="Escribe tu nombre"
                            bind:value={nombre}
                            required
                        />
                    </div>

                    <div class="campo-resena">
                        <label for="resena-profesion">Profesión (opcional)</label>
                        <input
                            id="resena-profesion"
                            type="text"
                            maxlength="100"
                            placeholder="Ej. Psicóloga"
                            bind:value={profesion}
                        />
                    </div>

                    <fieldset class="campo-estrellas">
                        <legend>Tu valoración *</legend>

                        <div class="selector-estrellas">
                            {#each [1, 2, 3, 4, 5] as estrella}
                                {@const llena = estrella <= (hover || puntuacion)}
                                <button
                                    type="button"
                                    class="estrella-selector"
                                    class:activa={llena}
                                    aria-label={`${estrella} ${estrella === 1 ? 'estrella' : 'estrellas'}`}
                                    aria-pressed={estrella === puntuacion}
                                    onclick={() => (puntuacion = estrella)}
                                    onmouseenter={() => (hover = estrella)}
                                    onmouseleave={() => (hover = 0)}
                                    onfocus={() => (hover = estrella)}
                                    onblur={() => (hover = 0)}
                                >{llena ? '★' : '☆'}</button>
                            {/each}
                        </div>

                        <p class="ayuda-estrellas">
                            {puntuacion > 0
                                ? `Has elegido ${puntuacion} de 5 estrellas.`
                                : 'Selecciona de 1 a 5 estrellas.'}
                        </p>
                    </fieldset>

                    <div class="campo-resena">
                        <label for="resena-texto">Tu opinión</label>
                        <textarea
                            id="resena-texto"
                            rows="5"
                            minlength="10"
                            maxlength="1500"
                            placeholder="Cuéntanos cómo ha sido tu experiencia..."
                            bind:value={texto}
                            required
                        ></textarea>
                    </div>

                    <!-- Campo trampa antispam: debe permanecer vacío -->
                    <div class="campo-antispam" aria-hidden="true">
                        <label for="resena-website">No rellenes este campo</label>
                        <input
                            id="resena-website"
                            type="text"
                            tabindex="-1"
                            autocomplete="off"
                            bind:value={antispam}
                        />
                    </div>

                    <label class="consentimiento-resena">
                        <input type="checkbox" bind:checked={consentimiento} required />
                        <span>
                            Autorizo que mi nombre, valoración y opinión
                            se publiquen en la web si la reseña es aprobada.
                            Mi profesión es opcional.
                        </span>
                    </label>

                    <p class="aviso-moderacion">
                        Todas las opiniones se revisan antes de publicarse.
                    </p>

                    {#if mensaje}
                        <p
                            class="resenas-mensaje"
                            class:resenas-mensaje--correcto={mensaje.tipo === 'correcto'}
                            class:resenas-mensaje--error={mensaje.tipo === 'error'}
                            role="status"
                            aria-live="polite"
                        >
                            {mensaje.texto}
                        </p>
                    {/if}

                    <button class="boton-enviar-resena" type="submit" disabled={enviando}>
                        {enviando ? 'Enviando opinión...' : 'Enviar mi opinión'}
                        <span aria-hidden="true">→</span>
                    </button>
                </form>
            </div>

        </div>
    </section>

</main>


<style>
    /* =========================================================
       COLORES, FUENTES Y MEDIDAS GENERALES
       ========================================================= */

    :global(:root) {
        --primary: #006953;
        --primary-container: #2b826b;
        --secondary: #b21f5c;

        --surface: #faf9f6;
        --surface-low: #f4f3f0;

        --on-surface: #1a1c1a;
        --on-surface-variant: #3e4945;

        --outline-variant: #bec9c3;

        --fuente-titulos:
            'Noto Serif',
            Georgia,
            'Times New Roman',
            serif;

        --fuente-texto:
            'Plus Jakarta Sans',
            system-ui,
            -apple-system,
            'Segoe UI',
            sans-serif;

        --margen: 1.25rem;
        --ancho-max: 1280px;
        --gutter: 1.5rem;
    }

    @media (min-width: 768px) {
        :global(:root) {
            --margen: 2rem;
        }
    }

    @media (min-width: 1024px) {
        :global(:root) {
            --margen: 3rem;
        }
    }

    /* =========================================================
       BASE GENERAL
       ========================================================= */

    :global(*, *::before, *::after) {
        box-sizing: border-box;
    }

    :global(body) {
        margin: 0;
        background: var(--surface);
        color: var(--on-surface);
        font-family: var(--fuente-texto);
        font-size: 20px;
        line-height: 1.6;
        -webkit-font-smoothing: antialiased;
    }

    :global(img) {
        display: block;
        max-width: 100%;
    }

    :global(a:focus-visible),
    :global(input:focus-visible),
    :global(select:focus-visible) {
        outline: 2px solid var(--primary);
        outline-offset: 3px;
    }

    /* =========================================================
       TÍTULOS, PÁRRAFOS Y LISTAS
       ========================================================= */

    h1,
    h2,
    h3 {
        margin: 0;
        font-family: var(--fuente-titulos);
        color: var(--on-surface);
    }

    h1 {
        line-height: 1.17;
    }

    h2 {
        font-size: clamp(1.75rem, 1.4rem + 1.2vw, 2.25rem);
        font-weight: 500;
        line-height: 1.22;
        letter-spacing: -0.015em;
    }

    h3 {
        font-size: 1.25rem;
        font-weight: 600;
        line-height: 1.4;
    }

    p,
    ul,
    address {
        margin: 0;
    }

    ul {
        padding: 0;
        list-style: none;
    }

    address {
        font-style: normal;
    }

    /* =========================================================
       SECCIONES GENERALES
       ========================================================= */

    main {
        --pad-y: 2.5rem;
    }

    main > section {
        padding-block-start: var(--pad-top, var(--pad-y));
        padding-block-end: var(--pad-y);
        padding-inline:
            max(
                var(--margen),
                calc((100% - var(--ancho-max)) / 2 + var(--margen))
            );
    }

    @media (min-width: 1024px) {
        main {
            --pad-y: 4rem;
        }
    }

    /* =========================================================
       HERO
       ========================================================= */

    .imagen_entrada {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1.5rem;
        align-items: center;
        background: var(--surface-low);
        overflow: hidden;
    }

    .imagen_entrada > div:first-child {
        grid-row: 1;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
    }

    .imagen_entrada h1 {
        font-size: clamp(2.125rem, 1.5rem + 2.5vw, 3rem);
        font-weight: 400;
        line-height: 1.17;
        letter-spacing: -0.02em;
    }

    .imagen_entrada > div:first-child > p:first-of-type {
        font-family: var(--fuente-titulos);
        font-style: italic;
        font-size: 1.625rem;
        line-height: 1.3;
        color: var(--primary);
    }

    .imagen_entrada > div:first-child > p:last-of-type {
        max-width: 36rem;
        font-size: 1.5rem;
        line-height: 1.6;
        color: var(--on-surface-variant);
    }

    .imagen_entrada > img {
        grid-row: 2;
        grid-column: 1;
        width: 100%;
        aspect-ratio: 4 / 5;
        max-height: 540px;
        object-fit: cover;
        border-radius: 1rem;
        box-shadow: 0 20px 40px rgba(26, 28, 26, 0.12);
    }

    .targeta_imagen_entrada {
        grid-row: 2;
        grid-column: 1;
        align-self: end;
        z-index: 1;
        margin: 1rem;
        padding: 1rem;
        display: grid;
        grid-template-columns: 1fr auto;
        column-gap: 1rem;
        align-items: center;
        background: rgba(250, 249, 246, 0.9);
        backdrop-filter: blur(12px);
        border-radius: 0.75rem;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }

    .targeta_imagen_entrada h2 {
        grid-column: 1;
        font-size: 1.125rem;
        font-weight: 600;
        line-height: 1.3;
        letter-spacing: 0;
    }

    .targeta_imagen_entrada p {
        grid-column: 1;
        font-size: 0.8125rem;
        line-height: 1.5;
        color: var(--on-surface-variant);
    }


    @media (min-width: 1024px) {
        .imagen_entrada {
            grid-template-columns: 7fr 5fr;
            gap: var(--gutter);
        }

        .imagen_entrada > div:first-child {
            grid-column: 1;
            grid-row: 1;
        }

        .imagen_entrada > img,
        .targeta_imagen_entrada {
            grid-column: 2;
            grid-row: 1;
            align-self: end;
        }
    }

    /* =========================================================
       BENEFICIOS
       ========================================================= */

    section[aria-labelledby='titulo-beneficios'] {
        --pad-top: 0;
        background: var(--surface-low);
        text-align: center;
    }

    section[aria-labelledby='titulo-beneficios'] h2 {
        margin-bottom: 1rem;
        font-size: 1.375rem;
    }

    section[aria-labelledby='titulo-beneficios'] ul {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0.5rem;
    }

    section[aria-labelledby='titulo-beneficios'] li {
        padding: 0.5rem 0.9rem;
        border-radius: 9999px;
        background: #fff;
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 0.02em;
        box-shadow: 0 1px 3px rgba(26, 28, 26, 0.08);
    }

    /* =========================================================
       QUIÉNES SOMOS
       ========================================================= */

    section[aria-labelledby='titulo-quienes-somos'] {
        display: grid;
        gap: 1rem;
        background: var(--surface);
    }

    section[aria-labelledby='titulo-quienes-somos'] h2 {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-family: var(--fuente-texto);
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        color: var(--primary);
    }

    section[aria-labelledby='titulo-quienes-somos'] h2::before {
        content: '';
        width: 1.5rem;
        height: 2px;
        background: var(--primary);
    }

    section[aria-labelledby='titulo-quienes-somos'] h3 {
        font-size: clamp(1.75rem, 1.4rem + 1.2vw, 2.25rem);
        font-weight: 500;
        line-height: 1.22;
        letter-spacing: -0.015em;
    }

    section[aria-labelledby='titulo-quienes-somos'] p {
        color: var(--on-surface-variant);
        line-height: 1.7;
    }

    section[aria-labelledby='titulo-quienes-somos'] img {
        width: 100%;
        object-fit: cover;
        box-shadow: 0 4px 12px rgba(26, 28, 26, 0.1);
    }

    section[aria-labelledby='titulo-quienes-somos'] img:nth-of-type(1) {
        aspect-ratio: 4 / 3;
        border-radius: 1rem;
    }

    section[aria-labelledby='titulo-quienes-somos'] img:nth-of-type(2) {
        display: none;
        aspect-ratio: 16 / 9;
        border-radius: 0.75rem;
    }

    @media (min-width: 640px) {
        section[aria-labelledby='titulo-quienes-somos'] img:nth-of-type(2) {
            display: block;
        }
    }

    @media (min-width: 1024px) {
        section[aria-labelledby='titulo-quienes-somos'] {
            grid-template-columns: 5fr 7fr;
            column-gap: 3rem;
            align-content: center;
        }

        section[aria-labelledby='titulo-quienes-somos'] h2 {
            grid-column: 2;
            grid-row: 1;
        }

        section[aria-labelledby='titulo-quienes-somos'] h3 {
            grid-column: 2;
            grid-row: 2;
        }

        section[aria-labelledby='titulo-quienes-somos'] p:nth-of-type(1) {
            grid-column: 2;
            grid-row: 3;
        }

        section[aria-labelledby='titulo-quienes-somos'] p:nth-of-type(2) {
            grid-column: 2;
            grid-row: 4;
        }

        section[aria-labelledby='titulo-quienes-somos'] img:nth-of-type(1) {
            grid-column: 1;
            grid-row: 1 / span 4;
            height: 100%;
            min-height: 20rem;
            aspect-ratio: auto;
        }

        section[aria-labelledby='titulo-quienes-somos'] img:nth-of-type(2) {
            grid-column: 1;
            grid-row: 4;
            align-self: end;
            justify-self: end;
            z-index: 1;
            width: 55%;
            margin: 0 -1rem -1rem 0;
            border: 4px solid var(--surface);
        }
    }

    /* =========================================================
       SERVICIOS Y ENTORNO
       ========================================================= */

    section[aria-labelledby='titulo-servicios'] {
        background: var(--surface-low);
    }

    section[aria-labelledby='titulo-servicios'] > h2,
    section[aria-labelledby='titulo-servicios'] > p {
        max-width: 42rem;
        margin-inline: auto;
        text-align: center;
    }

    section[aria-labelledby='titulo-servicios'] > p {
        margin-top: 0.5rem;
        color: var(--on-surface-variant);
    }

    .servicios {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--gutter);
        margin-top: 2.5rem;
    }

    .servicios li {
        display: grid;
        justify-items: center;
        text-align: center;
        padding: 1.5rem;
        border-radius: 1rem;
        background: #fff;
        box-shadow: 0 1px 4px rgba(26, 28, 26, 0.08);
        transition: box-shadow 0.2s ease;
    }

    .servicios li:hover {
        box-shadow: 0 6px 18px rgba(26, 28, 26, 0.12);
    }

    .targeta_coffee,
    .targeta_audio {
        align-items: center;
    }

    .servicios h3 {
        margin-bottom: 0.25rem;
    }

    .servicios p,
    .servicios address {
        font-size: 0.8125rem;
        line-height: 1.6;
        color: var(--on-surface-variant);
    }

    @media (min-width: 768px) {
        .servicios {
            grid-template-columns: repeat(4, 1fr);
        }
    }

    @media (min-width: 1024px) {
        .servicios {
            grid-template-columns: repeat(2, 2fr);
        }
    }
    /* Estilos del formulario de reseñas (bloque único). */

/* FORMULARIO DE RESEÑAS — DISEÑO DE LA CAPTURA */

.resenas-formulario {
    width: 100%;
    max-width: 840px;
    margin: 40px auto 0;
    padding: 36px;
    border: 1px solid #e5e0d6;
    border-radius: 4px;
    background: #ffffff;
    box-sizing: border-box;
}

.formulario-encabezado {
    margin-bottom: 28px;
}

.formulario-encabezado h3 {
    margin: 0;
    color: #30352f;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 32px;
    font-weight: 400;
    line-height: 1.3;
}

.formulario-encabezado p {
    margin-top: 12px;
    color: #777b73;
    font-size: 15px;
    line-height: 1.7;
}

.formulario-resena {
    display: grid;
    gap: 24px;
}

.campo-resena {
    display: grid;
    gap: 10px;
    min-width: 0;
}

.campo-resena label,
.campo-estrellas legend {
    color: #30352f;
    font-size: 15px;
    font-weight: 500;
}

.campo-resena input,
.campo-resena textarea {
    width: 100%;
    min-width: 0;
    padding: 17px 19px;
    border: 1px solid #dedbd3;
    border-radius: 6px;
    background: #fff;
    color: #30352f;
    font-family: inherit;
    font-size: 16px;
    line-height: 1.5;
    box-sizing: border-box;
    transition: border-color 0.2s ease;
}

.campo-resena input {
    min-height: 62px;
}

.campo-resena textarea {
    min-height: 174px;
    resize: vertical;
}

.campo-resena input::placeholder,
.campo-resena textarea::placeholder {
    color: #858780;
}

.campo-resena input:focus,
.campo-resena textarea:focus {
    border-color: #68785d;
    outline: none;
    box-shadow: 0 0 0 2px rgb(104 120 93 / 12%);
}

.campo-estrellas {
    min-width: 0;
    margin: 0;
    padding: 24px 19px 20px;
    border: 1px solid #e5e0d6;
    border-radius: 6px;
}

.campo-estrellas legend {
    padding: 0 6px;
}

.selector-estrellas {
    display: flex;
    flex-wrap: nowrap;
    justify-content: left;
    gap: clamp(5px, 1vw, 9px);
    width: 100%;
    margin-top: 5px;
}

.estrella-selector {
    display: grid;
    flex: 0 1 53px;
    width: 53px;
    min-width: 0;
    height: 53px;
    padding: 0;
    place-items: center;
    border: 1px solid #e5e0d6;
    border-radius: 7px;
    background: #fff;
    color: #aaa69c;
    font-size: clamp(19px, 6vw, 28px);
    cursor: pointer;
    transition: all 0.2s ease;
}

.estrella-selector:hover,
.estrella-selector.activa {
    border-color: #b48a46;
    background: #f8f4eb;
    color: #b48a46;
}


.estrella-selector:hover,
.estrella-selector.activa {
    border-color: #b48a46;
    background: #f8f4eb;
    color: #b48a46;
}

.estrella-selector:hover,
.estrella-selector.activa {
    border-color: #b48a46;
    background: #f8f4eb;
    color: #b48a46;
}

.ayuda-estrellas {
    margin-top: 15px;
    color: #777b73;
    font-size: 15px;
    line-height: 1.6;
}

.consentimiento-resena {
    display: flex;
    align-items: flex-start;
    gap: 15px;
    color: #777b73;
    font-size: 15px;
    line-height: 1.7;
    cursor: pointer;
}

.consentimiento-resena input {
    width: 16px;
    height: 16px;
    flex: 0 0 auto;
    margin-top: 5px;
    accent-color: #68785d;
}

.aviso-moderacion {
    margin-top: -8px;
    color: #777b73;
    font-size: 14px;
    line-height: 1.7;
}

.resenas-mensaje {
    padding: 14px 16px;
    border-radius: 6px;
    font-size: 14px;
    line-height: 1.6;
}

.resenas-mensaje--correcto {
    background: #edf0e8;
    color: #405039;
}

.resenas-mensaje--error {
    background: #f7e9e5;
    color: #922d2d;
}

.campo-antispam {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
}

.boton-enviar-resena {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    width: 100%;
    min-height: 59px;
    padding: 16px 24px;
    border: none;
    border-radius: 5px;
    background: #68785d;
    color: #fff;
    font-family: inherit;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s ease;
}

.boton-enviar-resena:hover:not(:disabled) {
    background: #526348;
}

.boton-enviar-resena:focus-visible {
    outline: 2px solid #68785d;
    outline-offset: 4px;
}

.boton-enviar-resena:disabled {
    cursor: wait;
    opacity: 0.65;
}

@media (max-width: 560px) {
    .resenas-formulario {
        padding: 24px 18px;
    }

    .campo-resena input {
        min-height: 54px;
    }

    .campo-resena textarea {
        min-height: 145px;
    }

    .estrella-selector {
        width: 45px;
        height: 45px;
    }
}
/* =========================================================
   AJUSTE DE TAMAÑOS DE LETRA SOLO PARA PC (≥1024px)
   ========================================================= */
@media (min-width: 1024px) {
    :global(body) {
        font-size: 18px;
    }

    /* Hero: tarjeta superpuesta */
    .targeta_imagen_entrada h2 {
        font-size: 1.25rem;
    }

    .targeta_imagen_entrada p {
        font-size: 0.9375rem;
    }

    /* Beneficios */
    section[aria-labelledby='titulo-beneficios'] h2 {
        font-size: 1.5rem;
    }

    section[aria-labelledby='titulo-beneficios'] li {
        padding: 0.6rem 1.25rem;
        font-size: 0.9375rem;
    }

    /* Quiénes somos */
    section[aria-labelledby='titulo-quienes-somos'] h2 {
        font-size: 0.875rem;
    }

    section[aria-labelledby='titulo-quienes-somos'] p {
        font-size: 1.125rem;
    }

    /* Servicios */
    .servicios p,
    .servicios address {
        font-size: 1.1em;
    }

    /* Formulario de reseñas */
    .formulario-encabezado p,
    .ayuda-estrellas,
    .consentimiento-resena,
    .campo-resena label,
    .campo-estrellas legend,
    .boton-enviar-resena {
        font-size: 16px;
    }

    .aviso-moderacion,
    .resenas-mensaje {
        font-size: 15px;
    }
}

p{
    font-size: 18px
}
</style>