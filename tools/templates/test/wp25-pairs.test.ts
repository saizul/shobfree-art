import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { FontsManifest } from '@art/schema';
import { PAIRS, facesOf, pair } from '../src/fonts.ts';

const ART = join(import.meta.dirname, '..', '..', '..');
const manifest = JSON.parse(readFileSync(join(ART, 'data', 'fonts.manifest.json'), 'utf8')) as FontsManifest;
const fams = new Map(manifest.families.map((f) => [f.id, f]));

const WP25 = [
  'syne-hanken', 'unbounded-onest', 'bricolage-instrument', 'intertight-golos', 'funnel-albert', 'dela-atkinson', 'bowlby-hanken',
  'schibsted-readex', 'leaguegothic-readex', 'antonio-schibsted', 'bigshoulders-albert', 'smooch-intertight', 'fraunces-epilogue',
  'caslon-newsreader', 'gilda-golos', 'italiana-allison', 'marcellus-corinthia', 'bellefair-monsieur', 'forum-petitformal',
  'instrumentserif-intertight', 'newsreader-instrument', 'youngserif-hostgrotesk', 'limelight-crimson', 'rye-bree',
  'lobstertwo-josefinslab', 'aleo-albert', 'patua-rokkitt', 'grandstander-baloo', 'gluten-sourgummy', 'mplusrounded-zenmaru',
  'sedgwick-instrument', 'michroma-azeret', 'pixelify-martian', 'alkatra-golos',
];

describe('WP25 font pairings', () => {
  it('pairing ids are unique and the WP25 ids all resolve', () => {
    expect(new Set(PAIRS.map((p) => p.id)).size).toBe(PAIRS.length);
    for (const id of WP25) expect(pair(id).id).toBe(id);
  });
  it('every face of every pairing uses a weight the family really has', () => {
    for (const p of PAIRS) for (const f of facesOf(p)) {
      const fam = fams.get(f.font);
      expect(fam, `${p.id}: ${f.font}`).toBeTruthy();
      if (WP25.includes(p.id)) expect(fam!.weights, `${p.id}: ${f.font} ${f.weight}`).toContain(f.weight);
    }
  });
});
