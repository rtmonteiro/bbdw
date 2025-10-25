<script lang="ts">
    import type { IActivity } from "../models/Activity.model";

    const {
        activity,
        pos,
    }: { activity: IActivity; pos: { start: number; duration: number } } =
        $props();

    const mapTrilhaCSS: Record<string, string> = {
        Experiência: "experiencia",
        Desenvolvimento: "desenvolvimento",
        "Governança & Gestão de TI": "governanca_gestaodeti",
        Inovação: "inovacao",
        "IA & Analytics": "ia_analytics",
        "Empreendedorismo & Negócios": "empreendedorismo_negocios",
        "Marketing & Comunicação": "marketing_comunicacao",
        Agilidade: "agilidade",
        ASG: "asg",
        Cibersegurança: "ciberseguranca",
        "Pessoas & Transformação": "pessoas_transformacao",
        Infraestrutura: "infraestrutura",
        Agro: "agro",
    };
</script>

<div
    class="activity track--{mapTrilhaCSS[activity.trilha]}"
    style="--pos-x: {pos.start}px; --pos-w: {pos.duration}px;"
></div>

<style>
    .activity {
        margin: 1rem;
        padding: 0.5rem;
        border: 1px solid #ccc;
        border-radius: 0.5rem;
        transform: translateX(var(--pos-x));
        width: calc(var(--pos-w) * 6);
        height: 32px;
        transition: box-shadow 150ms ease-in-out;
    }

    .activity:hover {
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .activity.track--experiencia {
        background-color: var(--color--luminous-vivid-amber);
    }
    .activity.track--desenvolvimento {
        background-color: var(--color--pale-pink);
    }
    .activity.track--governanca_gestaodeti {
        background-color: var(--color--luminous-vivid-orange);
    }
    .activity.track--inovacao {
        background-color: var(--color--vivid-cyan-blue);
    }
    .activity.track--ia_analytics {
        background-color: var(--color--vivid-purple);
    }
    .activity.track--empreendedorismo_negocios {
        background-color: var(--color--pale-cyan-blue);
    }
    .activity.track--marketing_comunicacao {
        background-color: var(--color--cyan-bluish-gray);
    }
    .activity.track--agilidade {
        background-color: var(--color--vivid-red);
    }
    .activity.track--asg {
        background-color: var(--color--light-green-cyan);
    }
    .activity.track--ciberseguranca {
        background-color: var(--color--vivid-green-cyan);
    }
    .activity.track--pessoas_transformacao {
        background-color: var(--color--vivid-purple);
    }
    .activity.track--infraestrutura {
        background-color: var(--color-blue-600);
    }
    .activity.track--agro {
        background-color: var(--color-fuchsia-600);
    }
</style>
