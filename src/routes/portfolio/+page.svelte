<script>
  import { projects } from '$lib/data.js';
</script>

<h1>portfolio</h1>

{#each projects as p}
  <article>
    <h2>
      {#if p.url}
        <a href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a>
      {:else}
        {p.name}
      {/if}
    </h2>
    <p>{p.desc}</p>
    <p class="meta">{[p.year, p.lang, p.stat].filter(Boolean).join(' | ')}</p>
  </article>
{/each}

<style>
  article {
    margin: 1.5rem 0;
  }
  h2 {
    font-size: 1em;
    margin: 0;
  }
  p {
    margin: 0.25rem 0;
  }
  .meta {
    opacity: 0.65;
  }
</style>
