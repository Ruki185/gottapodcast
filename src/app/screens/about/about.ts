import { Component, inject } from '@angular/core';
import { LoadingService } from '@services/loading';
import { RssService } from '@services/rss';

@Component({
  imports: [],
  selector: 'gottapodcast-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class AboutComponent {
  private readonly loadingService = inject(LoadingService);
  private readonly rssService = inject(RssService);

  protected readonly isLoading = this.loadingService.isLoading;
  protected readonly averageDuration = this.rssService.averageDuration;
  protected readonly maxDuration = this.rssService.maxDuration;
  protected readonly generalData = this.rssService.generalData;
}
