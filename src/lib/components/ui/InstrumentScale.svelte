<script>
    import { instrumentRatio } from '../../instruments.js';
    export let value = null;
    export let max = null;
    export let target = null;
    export let redline = null;
    export let thermal = false;
    export let critical = null;
    $: span = thermal ? 588 : 288;
    $: ratio = instrumentRatio(value,max);
    $: marker = instrumentRatio(target,max);
    $: warning = instrumentRatio(redline,max);
    $: danger = instrumentRatio(critical,max);
</script>
{#if ratio !== null}
<svg class="instrument-scale" class:thermal viewBox="0 0 {thermal ? 600 : 300} 70" aria-hidden="true" focusable="false">
    <path class="scale-rail" d={'M5 6H'+(span+7)+'M5 5v42h'+(span+2)+'V5'}/>
    {#each Array(30) as _,i}
        <path class="scale-cell" class:lit={ratio > i/30} class:warning={warning !== null && i/30 >= warning} class:critical={danger !== null && i/30 >= danger} d={'M'+(7+i*span/30)+' 13l'+(span/30-3)+' -3v27l-'+(span/30-3)+' 3z'}/>
    {/each}
    {#each Array(7) as _,i}
        <path class="scale-tick" d={'M'+(7+i*span/6)+' 46v'+(i%2===0?8:4)}/>
        {#if i%2===0}<text x={7+i*span/6} y="67" text-anchor={i===0?'start':i===6?'end':'middle'}>{Math.round(max*i/6)}</text>{/if}
    {/each}
    {#if marker !== null}<path class="target-marker" d={'M'+(7+marker*span)+' 0l-5 7h10z'}/>{/if}
</svg>
{/if}
<style>
    .instrument-scale { display:block; width:100%; height:auto; overflow:visible; }
    .scale-rail,.scale-tick { fill:none; stroke:var(--border-light); stroke-width:1; }
    .scale-cell { fill:var(--gauge-track); }
    .scale-cell.lit { fill:var(--retro-green); }
    .scale-cell.lit.warning { fill:var(--retro-orange); }
    .scale-cell.lit.critical { fill:var(--retro-red); }
    .thermal .scale-cell.lit { fill:var(--retro-orange); }
    .target-marker { fill:var(--theme-text); }
    text { font:10px ui-monospace,monospace; fill:var(--theme-muted); }
</style>
