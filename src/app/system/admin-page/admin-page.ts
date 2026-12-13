import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { FlightsService } from '../../shared/services/flights';
import { IFlight } from '../../shared/models/avia.models';

@Component({
  selector: 'app-admin-page',
  standalone: false,
  templateUrl: './admin-page.html'
})
export class AdminPage implements OnInit {
  flights: IFlight[] = [];
  editingFlight: IFlight | null = null;
  message = '';
  error = '';

  constructor(
    private flightsService: FlightsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadFlights();
  }

  private clearAlerts(): void {
    this.message = '';
    this.error = '';
  }

  loadFlights(): void {
    this.flightsService.getAllFlights().subscribe({
      next: (data) => {
        this.flights = data;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Не удалось подключиться к серверу (проверьте json-server).';
        this.cdr.detectChanges();
      }
    });
  }

  onAddFlight(form: NgForm): void {
    if (form.invalid) return;
    this.clearAlerts();

    const newFlight: IFlight = {
      ...form.value,
      price: Number(form.value.price),
      seats: Number(form.value.seats)
    };

    this.flightsService.createFlight(newFlight).subscribe({
      next: () => {
        this.message = `Рейс ${newFlight.flightNumber} успешно добавлен в расписание!`;
        form.resetForm();
        this.loadFlights();
      },
      error: () => {
        this.error = 'Ошибка при добавлении рейса.';
        this.cdr.detectChanges();
      }
    });
  }

  startEdit(flight: IFlight): void {
    this.clearAlerts();
    this.editingFlight = { ...flight };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  saveEdit(): void {
    if (!this.editingFlight) return;
    this.clearAlerts();

    if (this.editingFlight.id === undefined || this.editingFlight.id === null) {
      this.error = 'У выбранного рейса отсутствует ID в базе данных.';
      return;
    }

    const updatedFlight: IFlight = {
      ...this.editingFlight,
      price: Number(this.editingFlight.price),
      seats: Number(this.editingFlight.seats)
    };

    this.flightsService.updateFlight(updatedFlight).subscribe({
      next: () => {
        this.message = `Рейс ${updatedFlight.flightNumber} успешно обновлён!`;
        this.editingFlight = null;
        this.loadFlights();
      },
      error: (err) => {
        this.error = `Ошибка при обновлении рейса (код: ${err?.status || 'нет связи с сервером'}).`;
        this.cdr.detectChanges();
      }
    });
  }

  deleteFlight(id: number | string | undefined): void {
    if (id === undefined || id === null) return;
    this.clearAlerts();

    this.flightsService.deleteFlight(id).subscribe({
      next: () => {
        this.message = 'Рейс удалён из базы данных.';
        if (this.editingFlight?.id === id) {
          this.editingFlight = null;
        }
        this.loadFlights();
      },
      error: () => {
        this.error = 'Ошибка при удалении рейса.';
        this.cdr.detectChanges();
      }
    });
  }
}
