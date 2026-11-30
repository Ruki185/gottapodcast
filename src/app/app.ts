import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '@components/header/header';
import { LoadingService } from '@services/loading';
import { RssService } from '@services/rss';

@Component({
  selector: 'gottapodcast-app',
  imports: [HeaderComponent, RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App implements OnInit {
  private readonly loadingService = inject(LoadingService);
  private readonly rssService = inject(RssService);

  ngOnInit() {
    if (this.rssService.feedItems().length === 0) {
      this.loadingService.showLoadingSpinner();
      this.rssService.fetchFeed().then(() => {
        this.loadingService.hideLoadingSpinner();
      });
    }
  }
}
