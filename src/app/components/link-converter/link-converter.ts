import { CdkCopyToClipboard } from '@angular/cdk/clipboard';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Highlight } from 'ngx-highlightjs';

const LIST_ITEM_LINK_REGEX = /^(\s*-\s*)(.+?):\s*(https?:\/\/\S+)\s*$/;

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
  styleUrl: './link-converter.css', // optional
})
export class LinkConverterComponent {
  protected readonly inputText = signal('');
  protected readonly copied = signal(false);

  protected readonly outputText = computed(() => {
    const raw = this.inputText();
    if (!raw.trim()) return '';

    return raw
      .split(/\r?\n/)
      .map((line) => this.convertLine(line))
      .join('\n');
  });

  public onCopied(success: boolean): void {
    if (!success) return;

    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }

  private convertLine(line: string): string {
    const match = line.match(LIST_ITEM_LINK_REGEX);
    if (!match) return line;

    // Destructuring statt match[1], match[2], match[3]
    const [, prefix, rawLinkText, rawUrl] = match;
    return `${prefix}<a target="_blank" rel="noopener noreferrer" href="${rawUrl.trim()}">${rawLinkText.trim()}</a>`;
  }
}
