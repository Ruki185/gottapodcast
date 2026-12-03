import { CdkCopyToClipboard } from '@angular/cdk/clipboard';
import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { RssService } from '@services/rss';
import { TextService } from '@services/text';
import { Highlight } from 'ngx-highlightjs';

@Component({
  selector: 'gottapodcast-article-generator',
  standalone: true,
  imports: [
    CdkCopyToClipboard,
    CommonModule,
    FormsModule,
    Highlight,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './article-generator.html',
  styleUrl: './article-generator.css',
})
export class ArticleGeneratorComponent {
  private readonly rssService = inject(RssService);
  private readonly textService = inject(TextService);

  private readonly defaultEpisodeNumber = (() => {
    const latest = this.rssService.episodeData[0]?.episodeNr;
    const number = Number(latest);
    return latest == null || !Number.isFinite(number) ? null : number + 1;
  })();

  protected readonly episodeNumber = signal<number | null>(this.defaultEpisodeNumber);
  protected readonly hosts = signal<string>('');
  protected readonly youtubeLink = signal<string>('');
  protected readonly description = signal<string>('');
  protected readonly rawChapters = signal<string>('');
  protected readonly linkList = signal<string>('');
  protected readonly copied = signal<boolean>(false);

  protected readonly outputText = computed(() => {
    const ep = this.episodeNumber() ?? 'XXX';
    const hostList = this.hosts().trim() || 'DEV und Ruki';
    const yt = this.youtubeLink().trim() || 'https://youtube.com';

    const descHtml = this.textService.formatDescription(this.description());
    const chaptersHtml = this.textService.formatChaptersForArticle(this.rawChapters());
    const linksHtml = this.textService.formatLinkListArticle(this.linkList());

    return `Die ${ep}. Folge des SpinDash-Podcasts mit ${hostList}: Der Gotta Pod Cast!<!--more-->

<!-- HIER ARTIKELBILD EINFÜGEN -->

${descHtml}

Livestreams jeden Donnerstag um 20 Uhr auf Twitch: <a target="_blank" href="http://www.twitch.tv/ruki185" rel="noopener">http://www.twitch.tv/ruki185</a>

<a target="_blank" href="https://discord.gg/KEAmvmKVPF" rel="noopener noreferrer">Hier geht's zu unserem Discord-Server</a>

Wie üblich kann es auch ein paar Stunden dauern, bis alle Dienste die neue Folge eingetragen haben.

<strong>Gotta Pod Cast! - Jetzt überall, wo es Podcasts gibt:</strong>
<a target="_blank" href="https://linktr.ee/gottapodcast" rel="noopener">Zur Übersicht (Linktree)</a>

Hinterlasst uns gerne einen Kommentar mit Feedback, Fragen und/oder Kritik! 
Das könnt ihr unter anderem unter diesem Newsbeitrag im Forum und auf dem <a target="_blank" href="https://discord.gg/KEAmvmKVPF" rel="noopener noreferrer">Discord-Server</a> tun.

<strong>Zum Direkthören auf der Website:</strong>
${yt}

<iframe src="https://player.pdcstrcdn.de?p=a07d8541-1b1d-4663-a55d-bbc12e0f200b&v=1775458474" width="100%" height="250px" style="border:0;overflow:hidden"></iframe>
(Der Webplayer zeigt aus technischen Gründen nur die aktuellste Folge an)

<strong>Zeitstempel</strong>
${chaptersHtml}

<strong>Weblinks zum Nachlesen:</strong>
Alle Weblinks zum Nachlesen entsprechen dem Stand des Datums des Artikels. Möglicherweise sind sie zu einem späteren Zeitpunkt nicht mehr verfügbar bzw. verändert.
${linksHtml}`;
  });

  public onCopied(success: boolean): void {
    this.textService.onCopied(success);
  }

  public resetForm(): void {
    this.episodeNumber.set(0);
    this.hosts.set('');
    this.youtubeLink.set('');
    this.description.set('');
    this.rawChapters.set('');
    this.linkList.set('');
  }
}
