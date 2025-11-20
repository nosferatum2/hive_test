import { Component, OnInit } from '@angular/core';

interface Tweet {
  id: number;
  user: string;
  avatar: string;
  content: string;
  images?: string[];
  timestamp: Date;
}

@Component({
  selector: 'app-twitter-feed',
  templateUrl: './twitter-feed.component.html',
  styleUrls: ['./twitter-feed.component.scss']
})
export class TwitterFeedComponent implements OnInit {
  tweets: Tweet[] = [];

  ngOnInit(): void {
    this.tweets = [
      {
        id: 1,
        user: 'John Doe',
        avatar: 'https://i.pravatar.cc/50?img=1',
        content: 'Hello world! This is my first tweet.',
        timestamp: new Date(),
        images: ['https://picsum.photos/200/100?random=1'],
      },
      {
        id: 2,
        user: 'Jane Smith',
        avatar: 'https://i.pravatar.cc/50?img=2',
        content: 'Angular 11 + ng-bootstrap is awesome!',
        timestamp: new Date(),
        images: [
          'https://picsum.photos/200/100?random=2',
          'https://picsum.photos/200/100?random=3',
        ],
      },
      {
        id: 3,
        user: 'Jane Smith',
        avatar: 'https://i.pravatar.cc/50?img=2',
        content: 'Another nice example with multiple images.',
        timestamp: new Date(),
        images: [
          'https://picsum.photos/200/100?random=4',
          'https://picsum.photos/200/100?random=5',
        ],
      },
    ];
  }

  trackById(index: number, tweet: Tweet) {
    return tweet.id;
  }
}
