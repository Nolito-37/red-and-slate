import { en } from "./copy.en";
import { fr, type Copy } from "./copy.fr";
import type { Lang } from "./site";

// All visible copy, in French (primary) and English.
export type { Copy };

export const copy: Record<Lang, Copy> = { fr, en };
