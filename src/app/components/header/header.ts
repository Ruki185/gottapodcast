import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink } from '@angular/router';
import { LoadingService } from '@services/loading';
import { RssService } from '@services/rss';
import { RoutingPathEnum } from '@utils/enums';

@Component({
  selector: 'gottapodcast-header',
  imports: [MatButtonModule, MatIconModule, MatToolbarModule, RouterLink],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class HeaderComponent {
  private readonly loadingService = inject(LoadingService);
  private readonly rssService = inject(RssService);

  protected readonly routingPathEnum = RoutingPathEnum;

  public refreshFeed(): void {
    this.loadingService.showLoadingSpinner();
    this.rssService.fetchFeed().then(() => {
      this.loadingService.hideLoadingSpinner();
    });
  }
}
