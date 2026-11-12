// WP3 icons + WP4 fonts. (WP5 templates / WP8 loaders are added later via the lead.)
export {
  loadIconsIndex,
  loadIcon,
  loadIcons,
  iconSvg,
  searchIcons,
  searchIconsPage,
  setIconsBase,
  type IconHit,
  type SearchOpts,
} from './icons';
export {
  loadFontsManifest,
  loadFontRanges,
  loadFont,
  getFamily,
  fontCss,
  fontStack,
  fontFamilyCss,
  nearestWeight,
  subsetsFor,
  setFontsBase,
  DEFAULT_RANGES,
  FALLBACK_BN,
  FALLBACK_LATIN,
  type FontRanges,
  type FontCssSpec,
} from './fonts';
export { loadTemplatesIndex, loadCategory, loadTemplateCategory, loadAllTemplates, loadTemplate, searchTemplates, filterTemplates, setTemplatesBase, findTemplates } from './templates';
export {
  buildTemplateIndex,
  searchTemplateIndex,
  matchTemplates,
  editDistance,
  isSubsequence,
  tokenize,
  SYNONYMS,
  type SearchableTemplate,
  type TemplateMatch,
  type TemplateSearchIndex,
  type MatchTier,
  type MatchOptions,
} from './search-templates';
