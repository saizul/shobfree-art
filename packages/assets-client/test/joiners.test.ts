import { describe, expect, it } from 'vitest';
import { withoutJoiners } from '../src/fonts';
describe('withoutJoiners', () => {
  it('splits ranges around ZWNJ/ZWJ', () => {
    expect(withoutJoiners('U+0000-00FF,U+2000-206F,U+20AC')).toBe('U+0000-00FF,U+2000-200B,U+200E-206F,U+20AC');
    expect(withoutJoiners('U+200C-200D')).toBe('');
    expect(withoutJoiners('U+200D')).toBe('');
  });
});
