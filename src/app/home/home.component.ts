import { Component, OnInit } from '@angular/core';
import { finalize } from 'rxjs/operators';

import { QuoteService } from './quote.service';
import { weatherItemMock } from '@app/home/weatherItemMock';
import { WeatherItemModel } from '@shared/model/weather.model';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  quote: string | undefined;
  isLoading = false;
  item: WeatherItemModel = weatherItemMock;
  loremMock =
    'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Beatae eligendi eum excepturi facilis ipsa itaque molestias nulla, pariatur perspiciatis quia quidem ratione repellat reprehenderit rerum saepe temporibus totam vel veniam?';

  constructor(
    private quoteService: QuoteService,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.isLoading = true;
    this.quoteService
      .getRandomQuote({ category: 'dev' })
      .pipe(
        finalize(() => {
          this.isLoading = false;
        })
      )
      .subscribe((quote: string) => {
        this.quote = quote;
      });
  }

  simulateErrorInterceptor() {
    this.http.get('/not-existing').subscribe()
  }
}
