import {Injectable} from '@angular/core';

@Injectable({providedIn: 'root'})
export class ResumeDownloadService {
  private readonly fallbackUrls = [
    '/assets/aistudio/Haritha_Resume_c4754c16.pdf',
    '/assets/Haritha_Resume.pdf',
  ];

  private cachedBlobUrl: string | null = null;
  private inflightPromise: Promise<string | null> | null = null;

  constructor() {
    if (typeof window !== 'undefined' && typeof fetch === 'function') {
      void this.ensureBlobUrl(this.fallbackUrls[0]);
    }
  }

  download(primaryUrl: string, fileName: string): void {
    const resolvedName = fileName || 'Haritha_LN_Resume.pdf';

    // Synchronous path when the verified PDF blob is already cached in memory
    // (preserves trusted user gesture on mobile browsers, Safari, and iframes).
    if (this.cachedBlobUrl) {
      this.triggerAnchorDownload(this.cachedBlobUrl, resolvedName);
      return;
    }

    void this.ensureBlobUrl(primaryUrl).then((blobUrl) => {
      if (blobUrl) {
        this.triggerAnchorDownload(blobUrl, resolvedName);
        return;
      }

      // Final fallback if fetch/Blob is unavailable: open the static PDF in a new tab.
      const fallbackLink = document.createElement('a');
      fallbackLink.href = primaryUrl || this.fallbackUrls[0];
      fallbackLink.target = '_blank';
      fallbackLink.rel = 'noopener noreferrer';
      fallbackLink.style.display = 'none';
      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      document.body.removeChild(fallbackLink);
    });
  }

  private ensureBlobUrl(primaryUrl: string): Promise<string | null> {
    if (this.cachedBlobUrl) {
      return Promise.resolve(this.cachedBlobUrl);
    }
    if (this.inflightPromise) {
      return this.inflightPromise;
    }

    this.inflightPromise = this.fetchVerifiedBlobUrl(primaryUrl)
      .then((blobUrl) => {
        if (blobUrl) {
          this.cachedBlobUrl = blobUrl;
        }
        return blobUrl;
      })
      .finally(() => {
        this.inflightPromise = null;
      });

    return this.inflightPromise;
  }

  private async fetchVerifiedBlobUrl(primaryUrl: string): Promise<string | null> {
    const candidates = Array.from(new Set([primaryUrl, ...this.fallbackUrls].filter(Boolean)));

    for (const url of candidates) {
      try {
        const response = await fetch(url, {
          method: 'GET',
          credentials: 'include',
          cache: 'no-store',
        });

        if (!response.ok) {
          continue;
        }

        const buffer = await response.arrayBuffer();
        if (!this.isValidPdf(buffer)) {
          continue;
        }

        const pdfBlob = new Blob([buffer], {type: 'application/pdf'});
        return URL.createObjectURL(pdfBlob);
      } catch {
        // Try next candidate URL
      }
    }

    return null;
  }

  private triggerAnchorDownload(blobUrl: string, fileName: string): void {
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    link.rel = 'noopener noreferrer';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  private isValidPdf(buffer: ArrayBuffer): boolean {
    if (buffer.byteLength < 5) {
      return false;
    }
    const header = new Uint8Array(buffer, 0, 4);
    // "%PDF"
    return header[0] === 0x25 && header[1] === 0x50 && header[2] === 0x44 && header[3] === 0x46;
  }
}
