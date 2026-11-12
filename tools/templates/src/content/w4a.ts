/** W4-A pack index: English social & media templates (news, civic, technology, science, business, marketing, motivation, memes). */
import type { Entry } from '../catalog.ts';
import { W4A_NEWS, W4A_CIVIC } from './w4a-news.ts';
import { W4A_TECH, W4A_SCIENCE } from './w4a-tech.ts';
import { W4A_BUSINESS, W4A_MARKETING, W4A_MOTIVATION } from './w4a-biz.ts';
import { W4A_MEMES } from './w4a-meme.ts';

export const W4A_PACKS: Entry[][] = [W4A_NEWS, W4A_CIVIC, W4A_TECH, W4A_SCIENCE, W4A_BUSINESS, W4A_MARKETING, W4A_MOTIVATION, W4A_MEMES];
