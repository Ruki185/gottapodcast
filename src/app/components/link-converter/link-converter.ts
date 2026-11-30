import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'gottapodcast-link-converter',
  imports: [FormsModule, MatButtonModule, MatInputModule, MatFormFieldModule],
  templateUrl: './link-converter.html',
  styleUrl: './link-converter.css', // optional
})
export class LinkConverterComponent {
  protected inputText = signal('');
  protected copied = signal(false);

  protected outputText = computed(() => {
    const raw = this.inputText();
    if (!raw.trim()) return '';

    return raw
      .split(/\r?\n/) // Text in einzelne Zeilen aufteilen
      .map((line) => this.convertLine(line))
      .join('\n');
  });

  public copyToClipboard(): void {
    const text = this.outputText();
    if (!text) return;

    navigator.clipboard.writeText(text).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    });
  }

  private convertLine(line: string): string {
    // Gruppe 1: Einrückung + "- " (z. B. "  - ")
    // Gruppe 2: Linktext (alles vor ": http")
    // Gruppe 3: Die URL (beginnend mit http:// oder https://)
    const regex = /^(\s*-\s*)(.+?):\s*(https?:\/\/\S+)\s*$/;
    const match = line.match(regex);

    if (match) {
      const prefix = match[1];
      const text = match[2].trim();
      const url = match[3].trim();
      return `${prefix}<a target="_blank" href="${url}">${text}</a>`;
    }

    return line;
  }
}
