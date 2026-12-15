
<script lang="ts">
    import { asset } from '$app/paths';
    import '../app.css';

    import type { LayoutProps } from './$types';

    let { children }: LayoutProps = $props();
</script>

<svelte:head>
    <title>Sefina Lika Shalia | Junior Web Developer</title>

    <meta
        name="description"
        content="Personal portfolio of Sefina Lika Shalia, Junior Web Developer."
    />

    <meta name="viewport" content="width=device-width, initial-scale=1" />

    <link
  rel="icon"
  type="image/png"
  href={asset('images/programmer 1.png')}
/>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />

    <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
    />
</svelte:head>

{@render children()}
