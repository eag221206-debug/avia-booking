import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { System } from './system';
import { FlightsPage } from './flights-page/flights-page';
import { MyBookingsPage } from './my-bookings-page/my-bookings-page';
import { FlightDetailsPage } from './flight-details-page/flight-details-page';
import { AdminPage } from './admin-page/admin-page';

const routes: Routes = [
  {
    path: 'system',
    component: System,
    children: [
      { path: 'flights', component: FlightsPage },
      { path: 'my-bookings', component: MyBookingsPage },
      { path: 'flight/:id', component: FlightDetailsPage },
      { path: 'admin', component: AdminPage }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SystemRoutingModule {}
