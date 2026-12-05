import type { CountryEntry } from "../types";
import { usa } from "./usa";
import { uk } from "./uk";
import { ukraine } from "./ukraine";
import { russia } from "./russia";
import { georgia } from "./georgia";
import { azerbaijan } from "./azerbaijan";
import { romania } from "./romania";
import { uzbekistan } from "./uzbekistan";
import { morocco } from "./morocco";
import { portugal } from "./portugal";
import { korea } from "./korea";
import { canada } from "./canada";
import { egypt } from "./egypt";
import { southafrica } from "./southafrica";
import { tanzania } from "./tanzania";
import { seychelles } from "./seychelles";

// To add a country: copy one of these files, fill it in (texts in en/ar/he, photo in public/img/dest/,
// flag in public/flags/), and add it to this list. It then appears in the carousel, guide, visa check,
// Jewish travel, search boxes, trip finder, contact form and its own /destinations/<key> page.
export const COUNTRIES: CountryEntry[] = [usa, canada, uk, portugal, georgia, romania, azerbaijan, uzbekistan, korea, morocco, egypt, southafrica, tanzania, seychelles, ukraine, russia];
