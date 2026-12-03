import { Component, inject } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { ArticleGeneratorComponent } from '@components/article-generator/article-generator';
import { LinkConverterComponent } from '@components/link-converter/link-converter';
import { TimestampConverterComponent } from '@components/timestamp-converter/timestamp-converter';
import { LoadingService } from '@services/loading';

@Component({
  imports: [
    ArticleGeneratorComponent,
    LinkConverterComponent,
    MatTabsModule,
    TimestampConverterComponent,
  ],
  selector: 'gottapodcast-tools',
  styleUrl: './tools.css',
  templateUrl: './tools.html',
})
export class ToolsComponent {
  private readonly loadingService = inject(LoadingService);

  protected readonly isLoading = this.loadingService.isLoading;
}
