<script>
  import { experience } from '$lib/data.js';
</script>

<h1>experience</h1>

{#each experience as e}
  <section>
    <h2>{e.role}</h2>
    <p class="meta">{e.org}<br />{e.dates}</p>
    {#if e.desc}<p>{e.desc}</p>{/if}
    {#if e.links}
      <ul>
        {#each e.links as l}
          <li><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a></li>
        {/each}
      </ul>
    {/if}
  </section>
{/each}

<style>
  section {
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
