import { Routes } from '@angular/router';
import { AboutComponent } from '@screens/about/about';
import { MainComponent } from '@screens/main/main';
import { ToolsComponent } from '@screens/tools/tools';
import { RoutingPathEnum } from '@utils/enums';

export const routes: Routes = [
  { path: RoutingPathEnum.Main, component: MainComponent },
  { path: RoutingPathEnum.About, component: AboutComponent },
  { path: RoutingPathEnum.Tools, component: ToolsComponent },
  { path: '**', redirectTo: RoutingPathEnum.Main },
];
