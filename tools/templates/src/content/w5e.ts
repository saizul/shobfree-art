/** W5-E (wave 5: animated occasions — video invitations + animated greetings) pack index. */
import type { Entry } from '../catalog.ts';
import { W5E_BIRTHDAY, W5E_VALENTINE, W5E_MOTHERS, W5E_ANNIV } from './w5e-greet.ts';
import { W5E_XMAS, W5E_NEWYEAR, W5E_EID } from './w5e-season.ts';
import { W5E_WEDDING, W5E_BDAY_INV, W5E_SHOWER, W5E_PARTY, W5E_CORP, W5E_GRAD } from './w5e-inv.ts';

export const W5E_PACKS: Entry[][] = [W5E_WEDDING, W5E_BDAY_INV, W5E_SHOWER, W5E_PARTY, W5E_CORP, W5E_GRAD, W5E_BIRTHDAY, W5E_VALENTINE, W5E_MOTHERS, W5E_ANNIV, W5E_XMAS, W5E_NEWYEAR, W5E_EID];
