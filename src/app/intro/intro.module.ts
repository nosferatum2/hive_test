import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IntroRoutingModule } from '@app/intro/intro-routing.module';
import { IntroComponent } from '@app/intro/intro.component';
import { SharedModule } from '@shared';
import { CardsGridComponent } from './cards-grid/cards-grid.component';
import { NgbCarouselModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { TwitterFeedComponent } from './twitter-feed/twitter-feed.component';

@NgModule({
  imports: [CommonModule, IntroRoutingModule, SharedModule, NgbTooltipModule, NgbCarouselModule],
  declarations: [IntroComponent, CardsGridComponent, TwitterFeedComponent],
})
export class IntroModule {}
