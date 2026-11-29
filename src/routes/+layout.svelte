<script>
  import { page } from '$app/state';
  import { onMount } from 'svelte';

  let { children } = $props();

  const entries = [
    { href: '/experience', name: 'experience/' },
    { href: '/portfolio', name: 'portfolio/' },
    { href: '/contact', name: 'contact/' }
  ];

  const here = $derived(page.url.pathname.replace(/\/$/, '') || '/');

  let main;

  // Rubber-band effect when scrolling past the top or bottom of the page.
  onMount(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const MAX = 60;
    let offset = 0;
    let timer;
    let startY = null;

    const atTop = () => window.scrollY <= 0;
    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;

    const apply = (px, animate) => {
      main.style.transition = animate ? 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)' : 'none';
      main.style.transform = px ? `translateY(${px}px)` : '';
    };
    const release = () => {
      offset = 0;
      apply(0, true);
    };

    const onWheel = (e) => {
      if ((atTop() && e.deltaY < 0) || (atBottom() && e.deltaY > 0)) {
        const damping = 1 - Math.abs(offset) / MAX;
        offset = Math.max(-MAX, Math.min(MAX, offset - e.deltaY * 0.15 * damping));
        apply(offset, false);
        clearTimeout(timer);
        timer = setTimeout(release, 120);
      } else if (offset) {
        release();
      }
    };

    const onTouchStart = (e) => (startY = e.touches[0].clientY);
    const onTouchMove = (e) => {
      const y = e.touches[0].clientY;
      const dy = y - (startY ?? y);
      if ((atTop() && dy > 0) || (atBottom() && dy < 0)) {
        offset = Math.sign(dy) * Math.min(MAX, Math.abs(dy) * 0.3);
        apply(offset, false);
      } else {
        startY = y;
        if (offset) release();
      }
    };
    const onTouchEnd = () => {
      startY = null;
      if (offset) release();
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  });
</script>

<svelte:head>
  <title>{here === '/' ? 'alexander weimer' : `alexander weimer / ${here.slice(1)}`}</title>
</svelte:head>

<main bind:this={main}>
  <p>~{here === '/' ? '' : here}$ ls</p>

  <ul>
    {#if here !== '/'}
      <li><a href="/">../</a></li>
    {/if}
    {#each entries as e}
      <li>
        <a href={e.href} aria-current={here === e.href ? 'page' : undefined}>{e.name}</a>
      </li>
    {/each}
  </ul>

  <hr />

  {@render children()}
</main>

<style>
  :global(html) {
    overscroll-behavior-y: none;
    scrollbar-width: thin;
    scrollbar-color: #000 #eee;
  }
  :global(html::-webkit-scrollbar) {
    width: 10px;
  }
  :global(html::-webkit-scrollbar-track) {
    background: #eee;
  }
  :global(html::-webkit-scrollbar-thumb) {
    background: #000;
    border: 2px solid #eee;
    border-radius: 6px;
  }
  :global(html::-webkit-scrollbar-thumb:hover) {
    background: #555;
  }
  :global(body) {
    font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
    max-width: 60ch;
    margin: 2rem auto;
    padding: 0 1rem;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }
  :global(a:focus-visible) {
    outline: 2px solid #000;
    outline-offset: 2px;
  }
  :global(::selection) {
    background: #000;
    color: #fff;
  }
  main {
    will-change: transform;
  }
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  a[aria-current='page'] {
    font-weight: bold;
    text-decoration: none;
  }
  @media (max-width: 480px) {
    :global(body) {
      margin: 1rem auto;
      font-size: 0.95rem;
    }
  }
</style>
