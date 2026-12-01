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
  dateCreated: string;
  category: SheetCategory;
};

export async function getSheets(): Promise<Sheet[]> {
  const configuredUrl = import.meta.env.SHEETS_MANIFEST_URL;
  if (!configuredUrl) throw new Error('SHEETS_MANIFEST_URL is not set');

  const response = await fetch(new URL(configuredUrl));
  if (!response.ok) {
    throw new Error(`Could not load sheets manifest: ${response.status}`);
  }

  return (await response.json()) as Sheet[];
}
