import { formatDate } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { singleEpisode } from '@utils/interfaces';
import * as xml2js from 'xml2js';

@Service()
export class RssService {
  private readonly http = inject(HttpClient);

  public feedItems = signal<any[]>([]);
  private feedUrl: string = 'assets/gottapodcast.xml';
  public generalData: singleEpisode[] = [];

  public fetchFeed(): Promise<void> {
    this.generalData = [];
    return new Promise((resolve, reject) => {
      this.http.get(this.feedUrl, { responseType: 'text' }).subscribe((data) => {
        xml2js.parseString(data, (err, result) => {
          if (err) {
            reject(err);
            console.error(err);
          } else {
            this.feedItems.set(result.rss.channel[0].item);
            this.feedItems().forEach((x) => {
              this.generalData.push({
                episodeNr: x['itunes:episode'],
                title: x.title,
                description: x.description,
                year: Number(formatDate(new Date(x.pubDate), 'yyyy', 'en')),
                date: x.pubDate,
                imageUrl: x['itunes:image'][0]['$'].href,
                url: x.enclosure[0]['$'].url,
                author: x.author,
              });
            });
            resolve();
          }
        });
      });
    });
  }

  get years(): number[] {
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
  }
}
