/**
 * WP23 landing pages for the PDF / SVG / PowerPoint import ("open a file as an editable design").
 * Hand-written copy; honest about what converts well and what does not. No counts.
 */
import type { Faq } from './makers';

export interface ImportPage {
  slug: 'pdf-editor' | 'svg-editor' | 'pptx-editor';
  kind: 'pdf' | 'svg' | 'pptx';
  title: string; // ≤ 60 chars
  description: string; // ≤ 160 chars
  h1: string;
  lead: string;
  label: string; // short name for cards
  cta: string;
  art: { w: number; h: number; label: string };
  intro: string[];
  keeps: string[];
  limits: string[];
  steps: string[];
  faq: Faq[];
}

const PRIVACY = 'No. The file is opened by your own browser on your own device. Nothing is uploaded to a server, and the editor does not download anything from other websites while it reads your file.';

export const IMPORT_PAGES: ImportPage[] = [
  {
    slug: 'pdf-editor',
    kind: 'pdf',
    title: 'Edit a PDF Online Free — No Sign-up | ShobFree Art',
    description: 'Open a PDF in your browser and change its text, colours, shapes and pictures. Free, no account, nothing uploaded. Export to PDF, PNG or JPG again.',
    h1: 'Edit a PDF online, free',
    lead: 'Open a flyer, poster, menu or certificate as a design you can change — text, colours, shapes and pictures — then save it as a new PDF.',
    label: 'PDF editor',
    cta: 'Open a PDF',
    art: { w: 794, h: 1123, label: 'A4 · PDF' },
    intro: [
      'A PDF is made to be printed, not edited. ShobFree Art reads each page and rebuilds it from separate objects: every line of text becomes a text box, every shape becomes a shape and every photo becomes a picture you can move, crop or replace.',
      'There are two ways to open a file. "Editable" gives you the most freedom. "Exact look" keeps each page as a locked picture with the text placed on top as editable boxes — useful when a page has complex artwork you do not want to touch.',
    ],
    keeps: [
      'Page size, and up to 50 pages per file (each page becomes a page in the design)',
      'Text with its size, colour, bold and italic, grouped into lines and paragraphs',
      'Shapes, lines and their colours, including simple gradients',
      'Photos and other pictures, with their crop',
      'Password-protected files, once you type the password',
    ],
    limits: [
      'Fonts inside the PDF are replaced with the closest open font we have, so spacing can change slightly. The editor tells you which fonts were replaced.',
      'Scanned pages are pictures: their text cannot be edited (hidden OCR text is left out).',
      'Forms, comments, links and very detailed charts are simplified.',
    ],
    steps: [
      'Click "Open a PDF" and choose your file, or drop it on the start screen.',
      'Pick "Editable" or "Exact look" and wait a moment while the pages are read.',
      'Change the text, colours or pictures, then Download as PDF, PNG or JPG.',
    ],
    faq: [
      { q: 'Is my PDF uploaded anywhere?', a: PRIVACY },
      { q: 'Can I edit a PDF that has a password?', a: 'Yes, if you know the password. The editor asks for it and opens the file in your browser. It cannot open a file without the password.' },
      { q: 'Why does my text look a little different?', a: 'PDFs often use fonts we are not allowed to copy, so the editor picks the closest free font. Select the text and choose another font if you prefer.' },
      { q: 'How big can the PDF be?', a: 'Up to 50 MB and the first 50 pages. Very large files take longer to read on slower phones.' },
      { q: 'Can I save it as a PDF again?', a: 'Yes. Download as PDF (or print PDF with bleed and crop marks), PNG, JPG, WebP or SVG.' },
    ],
  },
  {
    slug: 'svg-editor',
    kind: 'svg',
    title: 'SVG Editor Online — Free, No Sign-up | ShobFree Art',
    description: 'Open an SVG and edit its shapes, colours, gradients and text in your browser. Free, no account, nothing uploaded. Export SVG, PNG or PDF.',
    h1: 'SVG editor online',
    lead: 'Open a logo, icon, illustration or chart exported from another tool and change its colours, shapes and text — then download it as SVG, PNG or PDF.',
    label: 'SVG editor',
    cta: 'Open an SVG',
    art: { w: 1080, h: 1080, label: 'SVG · vector' },
    intro: [
      'An SVG file is a list of shapes. ShobFree Art turns each one into an object you can select: paths, rectangles, circles and lines keep their fill, outline and gradients, text stays text, and groups stay together so you can move them as one.',
      'You can add anything from the editor — fonts, icons, photos, QR codes — and export the result as a clean SVG again, or as PNG and PDF.',
    ],
    keeps: [
      'Paths and basic shapes with fills, outlines, dashes and transparency',
      'Linear and radial gradients',
      'Text, with the font matched to our open fonts',
      'Embedded pictures and groups',
      'Rotations and other transforms (flattened into the objects)',
    ],
    limits: [
      'Clip paths, masks and filters are kept as a vector picture of that part, so it still looks right but is edited as one piece.',
      'Scripts, animations and links to outside files are removed for safety.',
      'Text on a path becomes straight text.',
    ],
    steps: [
      'Click "Open an SVG" and choose your file, or drop it on the start screen.',
      'Click any shape to change its colour, outline or size; double-click a group to edit inside it.',
      'Download as SVG, PNG, JPG or PDF.',
    ],
    faq: [
      { q: 'Is my SVG uploaded anywhere?', a: PRIVACY },
      { q: 'Will the colours and gradients stay?', a: 'Yes. Solid colours, transparency and linear or radial gradients are kept and stay editable.' },
      { q: 'What happens to fonts?', a: 'Text keeps its size and colour. If the font is not one of our open fonts, the closest one is used and the editor tells you which.' },
      { q: 'Can I add an SVG to a design I already have?', a: 'Yes. Drop it on the page and choose "Add to this design as a picture", or open it as a new editable design and copy the parts you need.' },
    ],
  },
  {
    slug: 'pptx-editor',
    kind: 'pptx',
    title: 'Open & Edit PowerPoint Online Free | ShobFree Art',
    description: 'Open a .pptx file in your browser and edit slides, text, shapes and pictures. Free, no account, nothing uploaded. Export to PDF, PNG or video.',
    h1: 'Open and edit PowerPoint online',
    lead: 'Turn a .pptx deck into slides you can redesign: change the text, colours, pictures and backgrounds, then export a PDF, images or an animated video.',
    label: 'PowerPoint editor',
    cta: 'Open a PowerPoint file',
    art: { w: 1920, h: 1080, label: '16:9 · slides' },
    intro: [
      'Each slide becomes a page at the size of your presentation. Titles and bullet lists keep their fonts, sizes and colours from the slide master, shapes keep their fills and outlines, and pictures keep their crop.',
      'Speaker notes come along as page notes. Files made in PowerPoint, Keynote (exported as .pptx) and Google Slides (downloaded as .pptx) all work.',
    ],
    keeps: [
      'Slide size, backgrounds (colour, gradient or picture) and theme colours',
      'Text boxes and placeholders, with bullets, alignment, bold, italic and colours',
      'Shapes, lines and arrows, groups and pictures',
      'Tables, which you can keep editing with Table → Edit cells',
      'Speaker notes',
    ],
    limits: [
      'Charts and SmartArt become placeholders: rebuild charts with Apps → Charts.',
      'Animations, transitions, video and audio are not imported.',
      'Password-protected decks must be saved without the password first. Old .ppt files must be saved as .pptx.',
    ],
    steps: [
      'Click "Open a PowerPoint file" and choose your .pptx, or drop it on the start screen.',
      'Each slide opens as a page. Edit text, swap photos or try a new colour palette.',
      'Download as PDF or images, or add animation and export an MP4 video.',
    ],
    faq: [
      { q: 'Is my presentation uploaded anywhere?', a: PRIVACY },
      { q: 'Do I need PowerPoint installed?', a: 'No. Everything happens in your browser, on a computer or a phone.' },
      { q: 'Will my fonts look the same?', a: 'Common Office fonts are matched to close open fonts (for example Calibri to Open Sans), so line breaks can move a little. The editor lists every replaced font.' },
      { q: 'Can I export it back to PowerPoint?', a: 'Not yet. You can download PDF, PNG, JPG, SVG, MP4, WebM or GIF, and save a project file to keep editing later.' },
    ],
  },
];

export const importHref = (kind: ImportPage['kind']) => `/editor/?import=${kind}`;
