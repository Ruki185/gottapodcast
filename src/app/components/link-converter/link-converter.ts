import { CdkCopyToClipboard } from '@angular/cdk/clipboard';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { TextService } from '@services/text';
import { Highlight } from 'ngx-highlightjs';

@Component({
  selector: 'gottapodcast-link-converter',
  imports: [
    CdkCopyToClipboard,
    FormsModule,
    Highlight,
    MatButtonModule,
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

  protected readonly inputText = signal('');
  protected readonly copied = this.textService.copied;

  protected readonly outputText = computed(() => this.textService.formatLinkList(this.inputText()));

  public onCopied(success: boolean): void {
    this.textService.onCopied(success);
  }
}
