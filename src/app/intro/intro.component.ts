import { Component, OnInit } from '@angular/core';
import { CardItem, TitleAlignment } from '@app/intro/cards-grid/cards-grid.component';

const TITLE_ALIGNMENTS: TitleAlignment[] = [
  'center',
  'center-bottom',
  'center-top',
  'left-center',
  'right-center',
  'right-bottom',
  'right-right',
];

@Component({
  selector: 'app-intro',
  templateUrl: './intro.component.html',
  styleUrls: ['./intro.component.scss'],
})
export class IntroComponent implements OnInit {
  myCards: CardItem[] = [
    {
      id: 1,
      url: '#',
      title: 'Park bench',
      subtitle: 'Outdoor',
      image: 'https://picsum.photos/600/400?random=1',
      description: 'Nice bench',
    },
    { id: 2, url: '#', title: 'Cup of coffee', subtitle: 'Cafe', image: 'https://picsum.photos/600/400?random=2' },
    { id: 3, url: '#', title: 'Cup of coffee', subtitle: 'Cafe', image: null },
    { id: 4, url: '#', title: 'Cup of coffee', subtitle: 'Cafe' },
    { id: 5, url: '#', title: 'Cup of coffee', subtitle: 'Cafe', image: 'https://picsum.photos/600/400?random=2' },
    { id: 6, url: '#', title: 'Cup of coffee', subtitle: 'Cafe', image: 'https://picsum.photos/600/400?random=3' },
    { id: 7, url: '#', title: 'Cup of coffee', subtitle: 'Cafe', image: 'https://picsum.photos/600/400?random=4' },
    { id: 8, url: '#', title: 'Cup of coffee', subtitle: 'Cafe', image: 'https://picsum.photos/600/400?random=5' },
    { id: 9, url: '#', title: 'Cup of coffee', subtitle: 'Cafe', image: 'https://picsum.photos/600/400?random=6' },
    { id: 10, url: '#', title: 'Cup of coffee', subtitle: 'Cafe', image: 'https://picsum.photos/600/400?random=7' },
    { id: 11, url: '#', title: 'Cup of coffee', subtitle: 'Cafe', image: 'https://picsum.photos/600/400?random=8' },
  ];
  constructor() {}

  ngOnInit(): void {
    this.myCards = this.myCards.map((card, index) => ({
      ...card,
      titleAlign: TITLE_ALIGNMENTS[index % TITLE_ALIGNMENTS.length],
    }));
  }
}
