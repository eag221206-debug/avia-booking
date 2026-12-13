import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SystemRoutingModule } from './system-routing-module';
import { SharedModule } from '../shared/shared-module';

import { System } from './system';
import { Header } from './shared/components/header/header';
import { Sidebar } from './shared/components/sidebar/sidebar';
import { FlightsPage } from './flights-page/flights-page';
import { MyBookingsPage } from './my-bookings-page/my-bookings-page';
import { FlightDetailsPage } from './flight-details-page/flight-details-page';
import { AdminPage } from './admin-page/admin-page';
import { RubCurrencyPipe } from './shared/pipes/rub-currency-pipe';
import { Dropdown } from './shared/directives/dropdown';

@NgModule({
  declarations: [
    System,
    Header,
    Sidebar,
    FlightsPage,
    MyBookingsPage,
    FlightDetailsPage,
    AdminPage,
    RubCurrencyPipe,
    Dropdown
  ],
  imports: [CommonModule, SharedModule, SystemRoutingModule]
})
export class SystemModule {}
