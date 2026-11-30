import { formatDate, SlicePipe } from '@angular/common';
import { Component, inject, inputBinding } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatTooltip } from '@angular/material/tooltip';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { EpisodeComponent } from '@components/episode/episode';
import { LoadingService } from '@services/loading';
import { RssService } from '@services/rss';
import { EpisodeModeEnum } from '@utils/enums';

@Component({
  imports: [EpisodeComponent, MatTooltip, MatButtonModule, SlicePipe],
  selector: 'gottapodcast-main',
  styleUrl: './main.css',
  templateUrl: './main.html',
})
export class MainComponent {
  private readonly dialog = inject(MatDialog);
  private readonly loadingService = inject(LoadingService);
  private readonly rssService = inject(RssService);
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly feed = this.rssService.feedItems;
  protected readonly isLoading = this.loadingService.isLoading;
  protected readonly episodeModeEnum = EpisodeModeEnum;

  public sanitizeHtml(html: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }

  public getChapters(descr: string): string {
    // TODO this needs to be in overlay-episode
    return '';
  }

  public refreshFeed(): void {
    this.loadingService.showLoadingSpinner();
    this.rssService.fetchFeed().then(() => {
      this.loadingService.hideLoadingSpinner();
    });
  }

  public openEpisode(item: any): void {
    if (item) {
      const dialogRef = this.dialog.open(EpisodeComponent, {
        width: '75%',
        bindings: [inputBinding('data', () => item)],
      });
      dialogRef.afterClosed().subscribe(() => {});
    }
  }

  public getTitle(item: any) {
    return item?.title;
  }

  public getNumberOfEpisodes(year: number) {
    return this.rssService.generalData.filter((x) => x.year === year).length;
  }

  protected getYear(date: string): number {
    return Number(formatDate(new Date(date), 'yyyy', 'en'));
  }

  get years(): number[] {
    return this.rssService.years;
  }
}
