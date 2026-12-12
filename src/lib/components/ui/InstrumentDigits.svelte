<script>
    import { digitLayout } from '../../instruments.js';
    export let value = '—';
    $: layout = digitLayout(value);
    const segments = {
        a:'10,2 52,2 59,9 51,16 11,16 4,9',
        b:'54,18 61,11 61,43 54,50 47,43 47,25',
        c:'54,54 61,61 61,89 54,96 47,89 47,61',
        d:'11,88 51,88 58,95 51,102 11,102 4,95',
        e:'7,54 14,61 14,89 7,96 0,89 0,61',
        f:'7,12 14,19 14,43 7,50 0,43 0,19',
        g:'10,45 51,45 58,52 51,59 10,59 3,52'
    };
</script>
<span class="instrument-digits"><span class="sr-only">{value}</span><svg viewBox="0 0 {layout.width} 104" aria-hidden="true" focusable="false">
    {#each layout.glyphs as glyph}
        <g transform={'translate(' + glyph.x + ',0)'}>
            {#if glyph.character === ':'}
                <circle cx="11" cy="35" r="5"/><circle cx="11" cy="76" r="5"/>
            {:else if glyph.character === '.'}
                <circle cx="8" cy="96" r="6"/>
            {:else}
                {#each Object.entries(segments) as [id,points]}<polygon {points} class:unlit={!glyph.segments.includes(id)} />{/each}
            {/if}
        </g>
    {/each}
</svg></span>
<style>
    .instrument-digits { display:inline-flex; align-items:center; max-width:100%; vertical-align:middle; color:inherit; }
    svg { display:block; height:1em; width:auto; max-width:100%; overflow:visible; fill:currentColor; }
    .unlit { opacity:var(--segment-unlit,.08); }
</style>
