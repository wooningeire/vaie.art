<script lang="ts">
import type { GalleryEntry } from "$/gallery/GalleryEntry";
import Button from "@/generic/Button.svelte";

let {
    work,
    onClick = null,
}: {
    work: GalleryEntry,
    onClick?: ((event: MouseEvent) => void) | null,
} = $props();

const image = $derived(work.image!);
</script>

<gallery-button>
    <a
        href={work.href}
        rel={work.external ? "external" : null}
        onclick={onClick}
    >
        <!-- TODO: doable wthout inline styles? -->
        <Button
            buttonStyle="image"
            style="height: 100%"
        >
            <gallery-button-media
                style:--aspect="{image.thumb.width} / {image.thumb.height}"
            >
                {#if image.thumb.src.endsWith(".mp4")}
                    <video
                        src={image.thumb.src}
                        width={image.thumb.width}
                        height={image.thumb.height}
                        class="bg"
                        autoplay
                        loop
                        muted
                        playsinline
                    ></video>

                    <video
                        src={image.thumb.src}
                        width={image.thumb.width}
                        height={image.thumb.height}
                        class="thumb"
                        autoplay
                        loop
                        muted
                        playsinline
                    ></video>
                {:else}
                    <img
                        src={image.thumb.src}
                        alt={work.label}
                        width={image.thumb.width}
                        height={image.thumb.height}
                        class="bg"
                        loading="lazy"
                        decoding="async"
                    />

                    <img
                        src={image.thumb.src}
                        alt={work.label}
                        width={image.thumb.width}
                        height={image.thumb.height}
                        class="thumb"
                        loading="lazy"
                        decoding="async"
                    />
                {/if}
            </gallery-button-media>
        </Button>
    </a>
</gallery-button>

<style lang="scss">
@use "$/styles/mixins";

gallery-button {
    position: relative;

    display: inline-grid;
    place-items: stretch;

    height: 8em;
    width: 8em;

    line-height: 1;

    > * {
        grid-area: 1/1;
    }
}

a {
    display: grid;
    place-self: stretch;

    opacity: 0.75;

    &:hover,
    &:focus-within {
        opacity: 1;

        gallery-entry-tags {
            opacity: 1;
        }

        gallery-button-media > img.bg,
        gallery-button-media > video.bg {
            filter: blur(8px) brightness(0.75);
            transform: scale(1.25);
        }
    }

    &:active {
        opacity: 0.15;
    }
}

gallery-button-media {
    display: grid;
    place-items: center;

    > * {
        grid-area: 1/1;
        min-width: 0;
        min-height: 0;
    }

    > img,
    > video {
        display: block;

        width: 100%;
        height: 100%;
        aspect-ratio: 1/1;

        &.thumb {
            object-fit: cover;

            filter: drop-shadow(0 0 0.25em oklch(0 0 0));
        }

        &.bg {
            object-fit: cover;

            filter: blur(8px) brightness(0.5);
            transform: scale(1.15);

            transition:
                blur 0.2s cubic-bezier(0, 0.5, 0.4, 1),
                transform 0.2s cubic-bezier(0, 0.5, 0.4, 1);
        }
    }
}
</style>
