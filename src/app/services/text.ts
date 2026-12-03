import { Service, signal } from '@angular/core';

const LIST_ITEM_LINK_REGEX_ARTICLE = /^(\s*-\s*)(.+?):\s*(https?:\/\/\S+?)(?:\s+\([^)]*\))?\s*$/;
const LIST_ITEM_LINK_REGEX_YOUTUBE = /(\bhttps?:\/\/\S+)\s+\([^)]*\)(\s*)$/;
const CHAPTER_LINE_REGEX = /^\s*-\s*(\d+:\d{2}(?::\d{2})?)\s+(.+?)\s*$/;

@Service()
export class TextService {
  public readonly copied = signal(false);

  public formatLinkListArticle(text: string): string {
    const raw = text;
    if (!raw.trim()) return '';

    return raw
      .split(/\r?\n/)
      .map((line) => this.formatLinkLine(line))
      .join('\n');
  }

  public formatLinkListYouTube(text: string): string {
    if (!text.trim()) return '';

    return text
      .split(/\r?\n/)
      .map((line) => line.replace(LIST_ITEM_LINK_REGEX_YOUTUBE, '$1$2'))
      .join('\n');
  }

  public formatLinkLine(text: string): string {
    const match = text.match(LIST_ITEM_LINK_REGEX_ARTICLE);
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

  public formatChaptersForArticle(text: string): string {
    const lines = this.splitLines(text);

    if (lines.length === 0) {
      return '';
    }

    return lines.map((line) => (line.startsWith('-') ? line : `- ${line}`)).join('\n');
  }

  public formatChaptersForPodcast(text: string): string {
    const lines = this.splitLines(text);

    if (lines.length === 0) return '';

    return (
      lines
        .map((line) => {
          const match = line.match(CHAPTER_LINE_REGEX);
          if (!match) return line;

          const [, timestamp, description] = match;
          return `(${timestamp}) ${description}`;
        })
        .join('<br>\n') + '<br>'
    );
  }

  public onCopied(success: boolean): void {
    if (!success) return;

    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }

  private splitLines(text: string): string[] {
    return text
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0);
  }
}
