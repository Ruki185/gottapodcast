import { CdkCopyToClipboard } from '@angular/cdk/clipboard';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { TextService } from '@services/text';
import { LinkListTypeEnum } from '@utils/enums';
import { Highlight } from 'ngx-highlightjs';

@Component({
  selector: 'gottapodcast-link-converter',
  imports: [
    CdkCopyToClipboard,
    FormsModule,
    Highlight,
    MatButtonModule,
    MatButtonToggleModule,
    MatCardModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
  ],
  templateUrl: './link-converter.html',
  styleUrl: './link-converter.css',
})
export class LinkConverterComponent {
  private readonly textService = inject(TextService);

  protected readonly inputText = signal<string>('');
  protected readonly copied = this.textService.copied;

  protected readonly linkListType = signal<LinkListTypeEnum>(LinkListTypeEnum.Article);

  protected readonly outputText = computed(() =>
    this.linkListType() === LinkListTypeEnum.Article
      ? this.textService.formatLinkListArticle(this.inputText())
      : this.textService.formatLinkListYouTube(this.inputText()),
  );

  protected readonly linkListTypeEnum = LinkListTypeEnum;

  public onCopied(success: boolean): void {
    this.textService.onCopied(success);
  }
}
