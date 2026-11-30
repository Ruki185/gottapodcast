import { Component } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  imports: [MatProgressSpinnerModule],
  selector: 'gottapodcast-global-loader',
  styleUrl: './global-loader.css',
  templateUrl: './global-loader.html',
})
export class GlobalLoaderComponent {}
