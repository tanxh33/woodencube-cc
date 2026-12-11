export type SheetCategory = 'japanese' | 'game' | 'other';

export type Sheet = {
  id: string;
  title: string;
  titleOther: string;
  artist: string;
  artistOther: string;
  instrument: string;
  tags: string[];
  pdfUrl: string;
  dateModified: string;
  category: SheetCategory;
};
