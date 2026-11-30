import { Service } from '@angular/core';
import { Chapter } from '@utils/interfaces';

@Service()
export class EpisodeService {
  public getSummary(description: string) {
    return description?.toString().replace('<p>', '').replace('</p>', '').split('<br>')[0];
  }

  public getChapters(input: string): Chapter[] {
    if (!input) {
      return [];
    }

    const doc = new DOMParser().parseFromString(input, 'text/html');
    const text = (doc.body.textContent ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
    const match = text.match(/Zeitstempel\s*:\s*([\s\S]*)/i);

    if (!match) {
      return [];
    }

    const chapterText = match[1];
    const regex = /^\s*\(?(\d{1,2}:)?\d{1,2}:\d{2}\)?\s+(.+?)\s*$/gm;
    const chapters: Chapter[] = [];

    let result: RegExpExecArray | null;

    while ((result = regex.exec(chapterText)) !== null) {
      const timestamp = result[0]
        .trim()
        .match(/\(?(\d{1,2}:)?\d{1,2}:\d{2}\)?/)?.[0]
        .replace(/[()]/g, '');

      if (!timestamp) {
        continue;
      }

      const title = result[2].trim();
      const parts = timestamp.split(':').map(Number);
      let seconds: number;

      if (parts.length === 2) {
        seconds = parts[0] * 60 + parts[1];
      } else {
        seconds = parts[0] * 3600 + parts[1] * 60 + parts[2];
      }

      chapters.push({
        timeInSeconds: seconds,
        timestamp,
        title,
      });
    }

    return chapters;
  }
}
