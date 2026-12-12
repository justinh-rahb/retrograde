// Vector readouts are derived from the same values as the text UI.
const SEGMENTS = {0:'abcdef',1:'bc',2:'abdeg',3:'abcdg',4:'bcfg',5:'acdfg',6:'acdefg',7:'abc',8:'abcdefg',9:'abcdfg','-':'g','—':'g'};
export function digitLayout(value) {
    let x = 0;
    const glyphs = [...String(value)].map(character => {
        const width = character === ':' ? 22 : character === '.' ? 16 : 62;
        const glyph = {character,x,width,segments:SEGMENTS[character] || ''};
        x += width + 4;
        return glyph;
    });
    return {glyphs,width:Math.max(1,x - 4)};
}
export function instrumentRatio(value, max) {
    return Number.isFinite(value) && Number.isFinite(max) && max > 0 ? Math.min(1,Math.max(0,value / max)) : null;
}
export const PANEL_LEGENDS = {
    'PRINT STATUS':'運転状況', 'CAMERA FEED':'映像監視', 'TOOLHEAD CONTROL':'位置制御',
    TEMPERATURES:'温度監視', EXTRUDER:'押出制御', 'MOTION LIMITS':'動作制限',
    CONSOLE:'通信記録', 'FANS & LIGHTS':'周辺制御', AFC:'材料供給'
};
