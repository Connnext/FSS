import JSZip from 'jszip';
import { SECTIONS } from '../data/fssData';
import type { SectionId } from '../types/fss';
import { downloadBlob, yieldToBrowser } from './diagramExport';
import { renderDiagramPngBytes } from './canvasDiagramRenderer';
import { DIAGRAM_CATALOG, getDiagramDrawioXml } from './drawioExport';
import { buildFullReportDocxBlob, buildSectionDocxBlob, type PngCache } from './docxExport';

export async function exportFullZipBundle(onProgress?: (message: string) => void): Promise<void> {
  const zip = new JSZip();
  const pngCache: PngCache = new Map();

  try {
    const drawioFolder = zip.folder('drawio');
    const pngFolder = zip.folder('png');

    // Render each diagram ONCE directly via Canvas 2D (no SVG Blob Image decode!)
    for (let i = 0; i < DIAGRAM_CATALOG.length; i += 1) {
      const item = DIAGRAM_CATALOG[i];
      onProgress?.(`Подготовка схем draw.io и PNG (${i + 1}/${DIAGRAM_CATALOG.length})…`);
      const xml = getDiagramDrawioXml(item.id);
      drawioFolder?.file(item.filename, xml, { compression: 'DEFLATE' });

      const png = await renderDiagramPngBytes(item.id, 1.5);
      pngCache.set(item.id, png);
      pngFolder?.file(item.filename.replace(/\.drawio$/i, '.png'), png.bytes, { compression: 'STORE' });
      await yieldToBrowser();
    }

    onProgress?.('Сборка полного Word-документа (ГОСТ)…');
    await yieldToBrowser();
    const fullDocx = await buildFullReportDocxBlob({ pngCache, onProgress });
    zip.file(fullDocx.filename, fullDocx.blob, { compression: 'STORE' });

    const sectionsFolder = zip.folder('sections');
    for (let i = 0; i < SECTIONS.length; i += 1) {
      const sec = SECTIONS[i];
      onProgress?.(`Сборка раздела ${sec.num} (${i + 1}/${SECTIONS.length})…`);
      const part = await buildSectionDocxBlob(sec.id as SectionId, pngCache);
      sectionsFolder?.file(part.filename, part.blob, { compression: 'STORE' });
      await yieldToBrowser();
    }

    onProgress?.('Упаковка ZIP-архива…');
    await yieldToBrowser();
    const zipBlob = await zip.generateAsync({ type: 'blob', compression: 'STORE' });
    downloadBlob(zipBlob, 'AutoMoyka_FSS_Kit_GorevMA.zip');
  } finally {
    pngCache.clear();
  }
}
