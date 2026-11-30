import { Component, computed, inject, input } from '@angular/core';
import { PlayerComponent } from '@components/player/player';
import { EpisodeService } from '@services/episode';
import { EpisodeModeEnum } from '@utils/enums';

@Component({
  selector: 'gottapodcast-episode',
  imports: [PlayerComponent],
  templateUrl: './episode.html',
  styleUrls: ['./episode.css'],
})
export class EpisodeComponent {
  public readonly data = input<any>();
  public readonly mode = input<EpisodeModeEnum>(EpisodeModeEnum.Dialog);

  private readonly episodeService = inject(EpisodeService);

  protected readonly summary = computed(() =>
    this.episodeService.getSummary(this.data().description?.['0']),
  );
  protected readonly imageUrl = computed(() => {
    const image = this.data()?.['itunes:image']?.[0];
    return image?.href ?? image?.$?.href ?? null;
  });

  protected readonly episodeModeEnum = EpisodeModeEnum;
}
