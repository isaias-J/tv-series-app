import { Component, signal } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { SeriesListComponent } from './series/series-list/series-list.component';


@Component({
  selector: 'app-root',
  imports: [
            
            HttpClientModule,
            SeriesListComponent
          ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tv-series-app');
}
