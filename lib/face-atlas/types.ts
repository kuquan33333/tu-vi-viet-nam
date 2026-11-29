export type FaceAtlasCategory = 'historical-term' | 'face-region' | 'symbolic-system' | 'palace-label';
export type VerificationStatus = 'catalogue-attested' | 'cross-reference-needed';
export interface FaceAtlasSource {
  id: string;
  title: string;
  creator: string;
  dateNote: string;
  sourceType: 'primary-historical' | 'scholarly-review' | 'scholarly-study';
  url: string;
  locator: string;
  rightsNote: string;
  editorialNote: string;
}
export interface FaceAtlasGlossaryEntry {
  id: string;
  term: string;
  hanViet: string;
  chinese: string;
  category: FaceAtlasCategory;
  definition: string;
  sourceIds: string[];
  verification: VerificationStatus;
  variationNote: string;
  scopeNote: string;
}
export interface FaceAtlasArticle {
  id: string;
  title: string;
  summary: string;
  body: string;
  sourceIds: string[];
  editorialBoundary: string;
}