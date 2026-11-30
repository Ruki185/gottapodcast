import { formatDate, SlicePipe } from '@angular/common';
import { Component, inject, inputBinding } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTooltip } from '@angular/material/tooltip';
import { EpisodeComponent } from '@components/episode/episode';
import { LoadingService } from '@services/loading';
import { RssService } from '@services/rss';
import { EpisodeModeEnum } from '@utils/enums';

@Component({
  imports: [
    EpisodeComponent,
    MatTooltip,
    MatButtonModule,
    MatDividerModule,
    MatExpansionModule,
    SlicePipe,
  ],
  selector: 'gottapodcast-main',
  styleUrl: './main.css',
  templateUrl: './main.html',
})
export class MainComponent {
  private readonly dialog = inject(MatDialog);
  private readonly loadingService = inject(LoadingService);
  private readonly rssService = inject(RssService);

  protected readonly feed = this.rssService.feedItems;
  protected readonly years = this.rssService.years;
  protected readonly isLoading = this.loadingService.isLoading;
  protected readonly episodeModeEnum = EpisodeModeEnum;

  public openEpisode(item: any): void {
    if (item) {
      this.dialog.open(EpisodeComponent, {
        width: 'fit-content',
        maxWidth: '60vw',
        maxHeight: '80vh',
        panelClass: 'episode-dialog',
        backdropClass: 'episode-dialog-backdrop',
        bindings: [inputBinding('data', () => item)],
      });
    }
  }

  public getTitle(item: any) {
    return item?.title;
  }

  public getNumberOfEpisodes(year: number) {
    return this.rssService.episodeData.filter((x) => x.year === year).length;
  }

  protected getYear(date: string): number {
    return Number(formatDate(new Date(date), 'yyyy', 'en'));
  }
}
