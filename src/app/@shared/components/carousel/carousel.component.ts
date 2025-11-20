import { Component, Input, ViewEncapsulation } from '@angular/core';
import { NgbCarouselConfig, NgbSlideEvent } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-carousel',
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.scss'],
  providers: [NgbCarouselConfig],
  encapsulation: ViewEncapsulation.None,
})
export class CarouselComponent {
  @Input() showNavigationIndicators = false;
  @Input() showNavigationArrows = false;

  images = [944, 1011, 984].map((n) => `https://picsum.photos/id/${n}/900/500`);
  interval = 0;

  activeIndex = 0;

  onSlide(event: NgbSlideEvent) {
    console.log(event);
    this.activeIndex = +event.current.replace('ngb-slide-', '');
  }
}
