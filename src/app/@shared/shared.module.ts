import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoaderComponent } from '@shared/components/loader/loader.component';
import { CarouselComponent } from '@shared/components/carousel/carousel.component';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  imports: [CommonModule, NgbCarouselModule],
  declarations: [LoaderComponent, CarouselComponent],
  exports: [LoaderComponent, CarouselComponent],
})
export class SharedModule {}
