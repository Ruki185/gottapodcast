import { formatDate } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { singleEpisode } from '@utils/interfaces';
import * as xml2js from 'xml2js';

@Service()
export class RssService {
  private readonly http = inject(HttpClient);

  public feedItems = signal<any[]>([]);
  public episodeData: singleEpisode[] = [];
  public generalData = signal<any>({});
  public readonly years = computed(() => {
    let years: number[] = [];
    this.feedItems()
      .map((x) => x.pubDate)
      .forEach((x) => {
        x = formatDate(new Date(x), 'yyyy', 'en');
        if (!years.includes(Number(x))) {
          years.push(Number(x));
        }
      });
    return years.sort((a, b) => b - a);
  });
  public readonly averageDuration = computed(() => {
    const durations = this.feedItems().flatMap((item) => {
      const raw = item['itunes:duration']?.[0]?.trim();
      if (!raw) return [];

      const parts = raw.split(':').map(Number);
      if (parts.length > 3 || parts.some((part: number) => !Number.isFinite(part) || part < 0)) {
        return [];
      }

      return [parts.reduce((total: number, part: number) => total * 60 + part, 0)];
    });

    if (durations.length === 0) return null;

    const average = Math.round(
      durations.reduce((total, seconds) => total + seconds, 0) / durations.length,
    );
    const hours = Math.floor(average / 3600);
    const minutes = Math.floor((average % 3600) / 60);
    const seconds = average % 60;

    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  });
  private feedUrl: string = 'assets/gottapodcast.xml';

  public fetchFeed(): Promise<void> {
    this.episodeData = [];
    this.generalData.set({});
    return new Promise((resolve, reject) => {
      this.http.get(this.feedUrl, { responseType: 'text' }).subscribe((data) => {
        xml2js.parseString(data, (err, result) => {
          if (err) {
            reject(err);
            console.error(err);
          } else {
            const channel = result.rss.channel[0];

            this.generalData.set({
              title: channel.title?.[0],
              image: channel['itunes:image']?.[0]?.$?.href,
              description: channel.description?.[0],
              author: channel['itunes:author']?.[0],
              email: channel['itunes:owner']?.[0]?.['itunes:email']?.[0],
            });

            this.feedItems.set(result.rss.channel[0].item);
            this.feedItems().forEach((x) => {
              this.episodeData.push({
                episodeNr: x['itunes:episode'],
                title: x.title,
                description: x.description,
                year: Number(formatDate(new Date(x.pubDate), 'yyyy', 'en')),
                date: x.pubDate,
                imageUrl: x['itunes:image'][0]['$'].href,
                url: x.enclosure[0]['$'].url,
                author: x.author,
                duration: x['itunes:duration'],
              });
            });
            resolve();
          }
        });
      });
    });
  }
}
