import { Routes } from '@angular/router';
import { ToolsComponent } from '@screens/tools/tools';
import { RoutingPathEnum } from '@utils/enums';
import { MainComponent } from '@screens/main/main';

export const routes: Routes = [
  { path: RoutingPathEnum.Main, component: MainComponent },
  { path: RoutingPathEnum.Tools, component: ToolsComponent },
  { path: '**', redirectTo: RoutingPathEnum.Main },
];
