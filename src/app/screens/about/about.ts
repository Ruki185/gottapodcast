import { Component, inject } from '@angular/core';
import { LoadingService } from '@services/loading';

@Component({
  imports: [],
  selector: 'gottapodcast-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class AboutComponent {
  private readonly loadingService = inject(LoadingService);

  protected readonly isLoading = this.loadingService.isLoading;
}
