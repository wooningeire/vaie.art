<script>
import "./index.scss";

import Canvas from "$/layout/wgpu-scene/Canvas.svelte";
</script>

<page-container>
    <Canvas />

    <nav></nav>
</page-container>

<style lang="scss">
page-container {
    display: grid;
    place-items: stretch;

    width: 100vw;
    height: 100vh;

    > :global(*) {
        grid-area: 1/1;
    }
}

nav {
    
}
</style>
