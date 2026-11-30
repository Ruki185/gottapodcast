import { Service, signal } from '@angular/core';

const LIST_ITEM_LINK_REGEX = /^(\s*-\s*)(.+?):\s*(https?:\/\/\S+)\s*$/;

@Service()
export class TextService {
  public readonly copied = signal(false);

  public formatLinkList(text: string): string {
    const raw = text;
    if (!raw.trim()) return '';

    return raw
      .split(/\r?\n/)
      .map((line) => this.formatLinkLine(line))
      .join('\n');
  }

  public formatLinkLine(text: string): string {
    const match = text.match(LIST_ITEM_LINK_REGEX);
    if (!match) return text;

    // Destructuring statt match[1], match[2], match[3]
    const [, prefix, rawLinkText, rawUrl] = match;
    return `${prefix}<a target="_blank" rel="noopener noreferrer" href="${rawUrl.trim()}">${rawLinkText.trim()}</a>`;
  }

  public formatDescription(text: string): string {
    if (!text.trim()) {
      return 'Hier folgt die Beschreibung der aktuellen Folge...';
    }
    return text
      .trim()
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim().replace(/\n/g, '<br>\n'))
      .join('\n\n');
  }

  public formatChapters(text: string): string {
    const lines = text
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    if (lines.length === 0) {
      return '';
    }

    return lines.map((line) => (line.startsWith('-') ? line : `- ${line}`)).join('\n');
  }

  public onCopied(success: boolean): void {
    if (!success) return;

    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}
