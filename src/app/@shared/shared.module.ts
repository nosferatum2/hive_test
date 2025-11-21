import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoaderComponent } from '@shared/components/loader/loader.component';
import { CarouselComponent } from '@shared/components/carousel/carousel.component';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { CurrentUserConcatPipe } from './pipes/current-user-concat.pipe';

@NgModule({
  imports: [CommonModule, NgbCarouselModule],
  declarations: [LoaderComponent, CarouselComponent, CurrentUserConcatPipe],
  exports: [LoaderComponent, CarouselComponent, CurrentUserConcatPipe],
})
export class SharedModule {}
