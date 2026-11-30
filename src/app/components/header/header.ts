import { Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { ActivatedRoute, Router } from '@angular/router';
import { RoutingPathEnum } from '@utils/enums';

@Component({
  selector: 'gottapodcast-header',
  imports: [MatButtonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class HeaderComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly routingPathEnum = RoutingPathEnum;
  protected readonly currentRoute = computed(() => this.route.snapshot.url[0]?.path);

  ngOnInit() {
    console.log(this.currentRoute());
  }

  public navigateToTools() {
    this.router.navigate([RoutingPathEnum.Tools]);
  }

  public navigateToMain() {
    this.router.navigate([RoutingPathEnum.Main]);
  }
}
