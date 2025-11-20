import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { IntroComponent } from './intro.component';

const routes: Routes = [
    {
      path: '',
      component: IntroComponent,
      data: { title: marker('Intro') },
    },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  providers: [],
})
export class IntroRoutingModule { }
