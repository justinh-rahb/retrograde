import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { compile } from 'svelte/compiler';
import { render } from 'svelte/server';
import { digitLayout, instrumentRatio } from '../src/lib/instruments.js';
async function component(name) {
    const url = new URL(`../src/lib/components/ui/${name}.svelte`,import.meta.url);
    const source = await readFile(url,'utf8');
    const code = compile(source,{generate:'server',filename:url.pathname}).js.code
        .replace(/from (['"])([^'"]+)\1/g,(_,q,s)=>`from ${q}${s.startsWith('.') ? new URL(s,url).href : import.meta.resolve(s)}${q}`);
    return (await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'))).default;
}
test('seven-segment graphics preserve signs, decimal points, long durations and unknown values', async () => {
    const Digits = await component('InstrumentDigits');
    for (const value of ['00:56:53','102:00:00','-12.30','214.8','0.000','—']) {
        const {body} = render(Digits,{props:{value}});
        assert.ok(body.includes(`>${value}</span>`),'Accessible numeric text must match the value');
        const layout = digitLayout(value);
        assert.equal(layout.glyphs.map(g=>g.character).join(''),value);
        assert.ok(layout.glyphs.every(g=>g.x>=0 && g.x+g.width<=layout.width));
    }
    assert.equal(digitLayout('0').glyphs[0].segments,'abcdef');
    assert.equal(digitLayout('1').glyphs[0].segments,'bc');
    assert.equal(digitLayout('-').glyphs[0].segments,'g');
    assert.equal(digitLayout('—').glyphs[0].segments,'g');
});
test('calibrated scales clamp real values and never manufacture readings or targets', async () => {
    assert.equal(instrumentRatio(60,120),.5);
    assert.equal(instrumentRatio(-10,120),0);
    assert.equal(instrumentRatio(400,300),1);
    assert.equal(instrumentRatio(0,300),0);
    for (const value of [NaN,Infinity,undefined,null,'60']) assert.equal(instrumentRatio(value,300),null);
    for (const max of [0,-1,NaN,Infinity,null,undefined]) assert.equal(instrumentRatio(60,max),null);
    const Scale = await component('InstrumentScale');
    // Explicitly unavailable calibration suppresses the graphic.
    assert.equal(render(Scale,{props:{value:60,max:0}}).body.includes('<svg'),false);
    assert.equal(render(Scale,{props:{value:NaN,max:300}}).body.includes('<svg'),false);
    const {body} = render(Scale,{props:{value:60,max:120,target:0,thermal:true}});
    assert.ok(body.includes('target-marker'));
    assert.ok(body.includes('>120</text>'));
    assert.ok(body.includes('viewBox="0 0 600 70"'));
    assert.equal(render(Scale,{props:{value:60}}).body.includes('<svg'),false);
    assert.equal(render(Scale,{props:{max:300}}).body.includes('<svg'),false);
});
