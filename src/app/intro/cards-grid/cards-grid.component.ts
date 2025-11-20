import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

export type TitleAlignment =
  | 'center'
  | 'center-bottom'
  | 'center-top'
  | 'left-center'
  | 'right-center'
  | 'right-bottom'
  | 'right-right';

export interface CardItem {
  id: string | number;
  url: string;
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  alt?: string;
  titleAlign?: TitleAlignment;
}

@Component({
  selector: 'app-cards-grid',
  templateUrl: './cards-grid.component.html',
  styleUrls: ['./cards-grid.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardsGridComponent {
  @Input() cards: CardItem[] = [];
  @Input() columns = 3; // default desktop columns

  trackById(index: number, item: CardItem) {
    return item.id;
  }
}
