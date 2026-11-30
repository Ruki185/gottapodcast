import { EpisodeService } from '@services/episode';
import { Component, inject, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { PlayerComponent } from '../player/player';

@Component({
  selector: 'gottapodcast-episode',
  imports: [PlayerComponent],
  templateUrl: './episode.html',
  styleUrls: ['./episode.css'],
})
export class EpisodeComponent {
  protected data = inject(MAT_DIALOG_DATA);
  private episodeService = inject(EpisodeService);

  ngOnInit() {}

  get title(): string {
    return this.data.item?.title;
  }

  get imageUrl(): string {
    return this.data.item?.imageUrl;
  }

  get summary(): string {
    return this.episodeService.getSummary(this.data.item?.description['0']);
  }

  get chapters(): string {
    return this.episodeService.getChapters(this.data.item?.description['0']);
  }
}
