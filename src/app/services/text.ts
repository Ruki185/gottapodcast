import { Service, signal } from '@angular/core';

const LIST_ITEM_LINK_REGEX_ARTICLE = /^(\s*-\s*)(.+?):\s*(https?:\/\/\S+?)(?:\s+\([^)]*\))?\s*$/;
const LIST_ITEM_LINK_REGEX_YOUTUBE = /(\bhttps?:\/\/\S+)\s+\([^)]*\)(\s*)$/;
const CHAPTER_LINE_REGEX = /^\s*-\s*(\d+:\d{2}(?::\d{2})?)\s+(.+?)\s*$/;

@Service()
export class TextService {
  public readonly copied = signal(false);

  public formatLinkListArticle(text: string): string {
    return this.formatLines(text, (line) => this.formatLinkLine(line));
  }

  public formatLinkListYouTube(text: string): string {
    return this.formatLines(text, (line) => line.replace(LIST_ITEM_LINK_REGEX_YOUTUBE, '$1$2'));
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

  public formatChaptersForPodcastJson(text: string): string {
    const lines = this.splitLines(text);

    if (lines.length === 0) return '';

    const chapters = lines.flatMap((line) => {
      const match = line.match(CHAPTER_LINE_REGEX);
      if (!match) return [];

      const [, timestamp, title] = match;
      const startTime = timestamp
        .split(':')
        .reduce((seconds, part) => seconds * 60 + Number(part), 0);

      return [{ startTime, title }];
    });

    return JSON.stringify({ version: '1.2.0', chapters }, null, 2);
  }

  public onCopied(success: boolean): void {
    if (!success) return;

    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }

  private splitLines(text: string): string[] {
    return text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  }

  private formatLines(text: string, formatLine: (line: string) => string): string {
    if (!text.trim()) return '';

    return text.split(/\r?\n/).map(formatLine).join('\n');
  }

  private formatLinkLine(text: string): string {
    const match = text.match(LIST_ITEM_LINK_REGEX_ARTICLE);
    if (!match) return text;

    // Destructuring statt match[1], match[2], match[3]
    const [, prefix, rawLinkText, rawUrl] = match;
    return `${prefix}<a target="_blank" rel="noopener noreferrer" href="${rawUrl.trim()}">${rawLinkText.trim()}</a>`;
  }
}
