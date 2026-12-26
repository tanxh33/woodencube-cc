export type SheetCategory = 'japanese' | 'game' | 'dppt' | 'vocaloid' | 'other';

export type Sheet = {
  id: string;
  title: string;
  titleOther: string;
  artist: string;
  artistOther: string;
  arrangements: Arrangement[];
  tags: string[];
  category: SheetCategory;
};

export type Arrangement = {
  id: string;
  dateModified: string;
  pdfUrl: string;
  isLatest?: boolean;
};
