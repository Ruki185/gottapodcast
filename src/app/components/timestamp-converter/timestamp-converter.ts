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
import { Highlight } from 'ngx-highlightjs';

@Component({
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
  selector: 'gottapodcast-timestamp-converter',
  styleUrl: './timestamp-converter.css',
  templateUrl: './timestamp-converter.html',
})
export class TimestampConverterComponent {
  private readonly textService = inject(TextService);

  protected readonly inputText = signal<string>('');
  protected readonly copied = this.textService.copied;

  protected readonly outputText = computed(() =>
    this.textService.formatChaptersForPodcast(this.inputText()),
  );

  public onCopied(success: boolean): void {
    this.textService.onCopied(success);
  }
}
