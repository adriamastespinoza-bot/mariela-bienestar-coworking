<script lang="ts">
    import { crearEnlaceWhatsapp } from '$lib/contacto';

    // Para cambiar el mensaje, edita solo este texto
    const MENSAJE =
        'Hola 👋 Estoy interesado/a en alquilar un espacio en BienEstar Patraix para mi actividad profesional. ¿Podrían indicarme disponibilidad, precios y cómo reservar?';

    const enlace = crearEnlaceWhatsapp(MENSAJE);
</script>


<a
    class="whatsapp"
    href={enlace}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Escríbenos por WhatsApp"
>
    <span class="whatsapp__icono" aria-hidden="true">
        <img
            src="/imagenes/whatsapp.svg"
            alt=""
            width="28"
            height="28"
        />
    </span>

    <span class="whatsapp__texto">
        Escríbenos por WhatsApp
    </span>
</a>

<style>
    /* Único estilo necesario: mantiene el botón fijo y visible en pantalla */
    .whatsapp {
        position: fixed;
        right: 1.25rem;
        bottom: 1.25rem;
        z-index: 50;

        display: inline-flex;
        align-items: center;
        gap: 0.65rem;

        padding: 0.45rem 1.1rem 0.45rem 0.45rem;

        border-radius: 9999px;
        background: #1fa855;
        color: #fff;

        font-family: var(--fuente-texto, system-ui, sans-serif);
        font-size: 0.875rem;
        font-weight: 600;
        line-height: 1;
        text-decoration: none;

        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.22);

        transition:
            transform 0.2s ease,
            box-shadow 0.2s ease,
            background 0.2s ease;
    }

    .whatsapp::before {
        content: '';
        position: absolute;
        inset: 0;
        z-index: -1;

        border-radius: inherit;
        background: #1fa855;

        animation: pulso 2.8s ease-out infinite;
    }

    .whatsapp:hover {
        background: #178a45;
        transform: translateY(-2px);
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.28);
    }

    .whatsapp:active {
        transform: translateY(0);
    }

    .whatsapp:focus-visible {
        outline: 3px solid #fff;
        outline-offset: 3px;
        box-shadow: 0 0 0 6px #1fa855;
    }

    .whatsapp__icono {
        display: grid;
        place-items: center;

        width: 2.5rem;
        height: 2.5rem;

        border-radius: 50%;
        background: rgba(255, 255, 255, 0.18);
    }

    @keyframes pulso {
        0% {
            transform: scale(1);
            opacity: 0.45;
        }
        70%,
        100% {
            transform: scale(1.35);
            opacity: 0;
        }
    }

    /* En móvil: solo el círculo con el icono */
    @media (max-width: 560px) {
        .whatsapp {
            right: 1rem;
            bottom: 1rem;
            padding: 0.35rem;
        }

        .whatsapp__texto {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip-path: inset(50%);
            white-space: nowrap;
        }

        .whatsapp__icono {
            width: 3rem;
            height: 3rem;
            background: transparent;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .whatsapp::before {
            animation: none;
        }

        .whatsapp {
            transition: none;
        }
    }
</style>