import { Component, computed, ElementRef, inject, input, ViewChild } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { EpisodeService } from '@services/episode';
import { EpisodeModeEnum } from '@utils/enums';

import { MatExpansionModule } from '@angular/material/expansion';

@Component({
  selector: 'gottapodcast-episode',
  imports: [
    MatChipsModule,
    MatDividerModule,
    MatExpansionModule,
    MatIcon,
    MatListModule,
    MatMenuModule,
  ],
  templateUrl: './episode.html',
  styleUrls: ['./episode.css'],
})
export class EpisodeComponent {
  @ViewChild('player')
  player!: ElementRef<HTMLAudioElement>;

  public readonly data = input<any>();
  public readonly mode = input<EpisodeModeEnum>(EpisodeModeEnum.Dialog);

  private readonly episodeService = inject(EpisodeService);

  protected readonly summary = computed(() =>
    this.episodeService.getSummary(this.data().description?.['0']),
  );
  protected readonly chapters = computed(() =>
    this.episodeService.getChapters(this.data().description?.['0']),
  );
  protected readonly imageUrl = computed(() => {
    const image = this.data()?.['itunes:image']?.[0];
    return image?.href ?? image?.$?.href ?? null;
  });
  protected readonly audio = computed(() => {
    const enclosure = this.data()?.enclosure?.[0];
    return enclosure?.$?.url ?? null;
  });

  protected readonly episodeModeEnum = EpisodeModeEnum;

  public jumpToTimestamp(seconds: number): void {
    const audio = this.player.nativeElement;
    audio.currentTime = seconds;
    audio.play();
  }
}
