import { Component } from '@angular/core';
import { HeaderComponent } from '@components/header/header';
import { LinkConverterComponent } from '@components/link-converter/link-converter';

@Component({
  imports: [LinkConverterComponent, HeaderComponent],
  selector: 'gottapodcast-tools',
  styleUrl: './tools.css',
  templateUrl: './tools.html',
})
export class ToolsComponent {}
