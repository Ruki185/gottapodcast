import { Component, Input } from '@angular/core';

@Component({
  selector: 'gottapodcast-player',
  templateUrl: './player.html',
  styleUrls: ['./player.css'],
})
export class PlayerComponent {
  @Input() item: any;
  public audio: string;

  constructor() {
    this.audio = this.item?.url;
  }

  log(item: any) {
    console.log(item);
  }
}
