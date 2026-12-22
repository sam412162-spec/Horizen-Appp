import { devices } from '../db/schema.js';
import { randomToken, sha256 } from '../lib/crypto.js';
import { bootstrap } from './bootstrap.js';

/**
 * Register a door reader:
 *   npm run device:create -- "Sea Point gate (outside)" in sea-point
 * mode: toggle | in | out (an entry reader outside the gate is "in", an exit reader inside is "out").
 * club: sea-point | gardens (optional). Prints the key once.
 */
const [name = 'Front door', mode = 'toggle', club] = process.argv.slice(2);
if (!['toggle', 'in', 'out'].includes(mode)) throw new Error('mode must be toggle, in or out');
if (club && !['sea-point', 'gardens'].includes(club)) throw new Error('club must be sea-point or gardens');
const { ctx, close } = await bootstrap();
const key = `dev_${randomToken(24)}`;
await ctx.db.insert(devices).values({ name, keyHash: sha256(key), mode: mode as 'toggle' | 'in' | 'out', club: (club as 'sea-point' | 'gardens' | undefined) ?? null });
console.log(`Device "${name}" created (mode: ${mode}${club ? `, ${club}` : ''}).\nDevice key (shown once, store it on the device):\n\n  ${key}\n`);
await close();
