import type { FaceAtlasSource } from './types';

/**
 * Source register for the historical face-culture atlas.
 * Historical text is linked, not copied. Modern scholarship is link-only.
 */
export const FACE_ATLAS_SOURCES: FaceAtlasSource[] = [
  {
    id: 'qjtc-631',
    title: '欽定古今圖書集成 · 博物彙編 · 藝術典 · 相術部 · 第六百三十一卷',
    creator: 'Imperial compilation; individual component authorship is not asserted here',
    dateNote: 'Qing-dynasty encyclopedic compilation; the cited digital contents page does not establish a single author or composition date for every included text.',
    sourceType: 'primary-historical',
    url: 'https://zh.wikisource.org/wiki/欽定古今圖書集成/博物彙編/藝術典/相術部',
    locator: 'Contents for volume 631: 神相全編一; 十三部位總要之圖/總歌; 十二宮五官之圖/訣; 面三停; 四學堂/八學堂.',
    rightsNote: 'Use as a bibliographic link only in this release. Do not reproduce scans, modern translations, or unverified diagrams. Check the hosting transcription terms before any future quotation.',
    editorialNote: 'The catalogue establishes that these topics occur in the compilation. A table-of-contents heading alone does not verify exact anatomical boundaries or a complete twelve-palace map.'
  },
  {
    id: 'qjtc-632',
    title: '欽定古今圖書集成 · 博物彙編 · 藝術典 · 相術部 · 第六百三十二卷',
    creator: 'Imperial compilation; 神相全編 is treated as a composite historical text',
    dateNote: 'Qing-dynasty encyclopedic compilation. Do not assign an uncontested single author or date to 神相全編.',
    sourceType: 'primary-historical',
    url: 'https://zh.wikisource.org/wiki/欽定古今圖書集成/博物彙編/藝術典/相術部',
    locator: 'Contents for volume 632: 五官總論/說; 採聽官/保壽官/監察官/審辨官/出納官; 五嶽; 四瀆; 六府; 三才三停.',
    rightsNote: 'Link-only use. Original Vietnamese summaries are authored independently; no modern translation or diagram is reproduced.',
    editorialNote: 'The volume contents explicitly pair ear/eyebrow/eye/nose/mouth with five historical official labels. The old physiognomic judgments are historical claims, not validated facts.'
  },
  {
    id: 'madan-park-2024',
    title: 'Predicting personality or prejudice? Facial inference in the age of artificial intelligence',
    creator: 'Shilpa Madan and Gayoung Park',
    dateNote: 'Current Opinion in Psychology, volume 58, article 101815 (2024); DOI 10.1016/j.copsyc.2024.101815.',
    sourceType: 'scholarly-review',
    url: 'https://doi.org/10.1016/j.copsyc.2024.101815',
    locator: 'Review article on human and AI facial inference, epistemic validity, practical relevance, and societal welfare.',
    rightsNote: 'Copyrighted scholarly work; link only. No abstract or full text is reproduced.',
    editorialNote: 'Use to frame limits and risks of treating facial appearance as evidence of inner traits.'
  },
  {
    id: 'keles-lin-adolphs-2021',
    title: 'A Cautionary Note on Predicting Social Judgments from Faces with Deep Neural Networks',
    creator: 'Umit Keles, Chujun Lin, and Ralph Adolphs',
    dateNote: 'Affective Science 2 (2021), 438–454; DOI 10.1007/s42761-021-00075-5.',
    sourceType: 'scholarly-study',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8664800/',
    locator: 'Open-access article; study of generalization and unintended correlated social judgments from facial images.',
    rightsNote: 'Link-only use in this release. Do not copy figures or long passages.',
    editorialNote: 'Supports a strict boundary between geometric landmark measurement and claims about personality or social attributes.'
  }
];

export function getFaceAtlasSource(id: string): FaceAtlasSource | undefined {
  return FACE_ATLAS_SOURCES.find((source) => source.id === id);
}