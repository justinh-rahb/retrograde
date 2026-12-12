import test from 'node:test';
import assert from 'node:assert/strict';
import { THEMES, DEFAULT_THEME, resolveTheme } from '../src/lib/themes.js';
import { validateConfig } from '../src/lib/config.js';
import { databaseSettings, validateRemote } from '../src/lib/settingsSync.js';

test('theme preferences survive Moonraker serialization and legacy configs use the build fallback', () => {
    assert.equal(resolveTheme(undefined), DEFAULT_THEME);
    assert.equal(resolveTheme({headingFont:'sans'}), DEFAULT_THEME);
    for (const {id} of THEMES) {
        const config = {appearance:{theme:id,headingFont:'mono'},server:{ip:'printer',port:'7125'}};
        validateConfig(config);
        const remote = validateRemote(JSON.parse(JSON.stringify({version:1,settings:databaseSettings(config)})));
        assert.deepEqual(remote.appearance,config.appearance);
        assert.equal(remote.server,undefined);
        assert.equal(resolveTheme(remote.appearance),id);
    }
    for (const theme of ['unknown','__proto__','url(https://invalid)',null,42,{},[]]) {
        assert.throws(() => validateConfig({appearance:{theme}}),/Invalid theme/);
        assert.equal(resolveTheme({theme}),DEFAULT_THEME);
    }
});
