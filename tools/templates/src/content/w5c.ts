/** W5-C (wave 5): animated posts II (tech, science, health, finance, beauty, fashion, kids, nonprofit, memes), GIF stickers, animated quotes. */
import type { Entry } from '../catalog.ts';
import { W5C_STICK } from './w5c-stick.ts';
import { W5C_TECH } from './w5c-tech.ts';
import { W5C_LIFE } from './w5c-life.ts';
import { W5C_STYLE } from './w5c-style.ts';
import { W5C_KIDS } from './w5c-kids.ts';
import { W5C_MEME } from './w5c-meme.ts';
import { W5C_QUOTE } from './w5c-quote.ts';

export const W5C_PACKS: Entry[][] = [W5C_TECH, W5C_LIFE, W5C_STYLE, W5C_KIDS, W5C_MEME, W5C_QUOTE, W5C_STICK];
