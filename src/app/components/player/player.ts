import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'gottapodcast-player',
  templateUrl: './player.html',
  styleUrls: ['./player.css'],
})
export class PlayerComponent {
  public readonly item = input<any>();

  protected readonly audio = computed(() => {
    const enclosure = this.item()?.enclosure?.[0];
    return enclosure?.$?.url ?? null;
  });
}
