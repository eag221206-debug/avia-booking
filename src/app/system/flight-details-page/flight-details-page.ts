import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FlightsService } from '../../shared/services/flights';
import { IFlight } from '../../shared/models/avia.models';

@Component({
  selector: 'app-flight-details-page',
  standalone: false,
  templateUrl: './flight-details-page.html'
})
export class FlightDetailsPage implements OnInit {
  flight: IFlight | null = null;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private flightsService: FlightsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.flightsService.getFlightById(id).subscribe({
      next: (data) => {
        this.flight = data;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Не удалось загрузить информацию о рейсе.';
        this.cdr.detectChanges();
      }
    });
  }
}
