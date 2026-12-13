import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IFlight } from '../models/avia.models';

@Injectable({
  providedIn: 'root'
})
export class FlightsService {
  private apiUrl = '/api/flights';

  constructor(private http: HttpClient) {}

  getAllFlights(): Observable<IFlight[]> {
    return this.http.get<IFlight[]>(this.apiUrl);
  }

  getFlightById(id: number | string): Observable<IFlight> {
    return this.http.get<IFlight>(`${this.apiUrl}/${id}`);
  }

  createFlight(flight: IFlight): Observable<IFlight> {
    return this.http.post<IFlight>(this.apiUrl, flight);
  }

  updateFlight(flight: IFlight): Observable<IFlight> {
    return this.http.put<IFlight>(`${this.apiUrl}/${flight.id}`, flight);
  }

  deleteFlight(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
