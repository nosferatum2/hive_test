import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Shell } from '@app/shell/shell.service';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { HasAccessTokenGuard } from '@app/auth/has-access-token.guard';

const routes: Routes = [
  Shell.childRoutes([
    {
      path: 'intro',
      loadChildren: () => import('./intro/intro.module').then((m) => m.IntroModule),
      data: { title: marker('Intro') },
      canLoad: [HasAccessTokenGuard],
    },
  ]),
  // Fallback when no prior route is matched
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  providers: [],
})
export class AppRoutingModule {}
