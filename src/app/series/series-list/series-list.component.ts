import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SeriesService } from '../series.service';
import { Serie } from '../serie';

@Component({
  selector: 'app-series-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './series-list.component.html',
  styleUrls: ['./series-list.component.css']
})
export class SeriesListComponent implements OnInit {
  series: Serie[] = [];
  selectedSerie: Serie | null = null;
  averageSeasons: number = 0;

  constructor(private seriesService: SeriesService) {}

  ngOnInit(): void {
    this.seriesService.getSeries().subscribe(data => {
      this.series = data;
      this.averageSeasons = this.calculateAverageSeasons();
    });
  }

  onSelectSerie(serie: Serie): void {
    this.selectedSerie = serie;
  }

  calculateAverageSeasons(): number {
    if (this.series.length === 0) return 0;
    const total = this.series.reduce((sum, serie) => sum + serie.seasons, 0);
    return Math.round(total / this.series.length);
  }
}
