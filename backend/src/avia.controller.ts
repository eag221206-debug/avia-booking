import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { DatabaseService } from './shared/database/database.service';

@Controller()
export class AviaController {
  constructor(private readonly db: DatabaseService) {}

  @Get('users')
  getUsers(@Query('email') email?: string) {
    return this.db.getUsers(email);
  }

  @Post('users')
  createUser(@Body() body: any) {
    return this.db.createUser(body);
  }

  @Get('flights')
  getFlights() {
    return this.db.getFlights();
  }

  @Get('flights/:id')
  getFlight(@Param('id') id: string) {
    return this.db.getFlightById(id);
  }

  @Post('flights')
  createFlight(@Body() body: any) {
    return this.db.createFlight(body);
  }

  @Put('flights/:id')
  updateFlight(@Param('id') id: string, @Body() body: any) {
    return this.db.updateFlight(id, body);
  }

  @Delete('flights/:id')
  deleteFlight(@Param('id') id: string) {
    return this.db.deleteFlight(id);
  }

  @Get('bookings')
  getBookings(@Query('userId') userId?: string) {
    return this.db.getBookings(userId);
  }

  @Post('bookings')
  createBooking(@Body() body: any) {
    return this.db.createBooking(body);
  }

  @Put('bookings/:id')
  updateBooking(@Param('id') id: string, @Body() body: any) {
    return this.db.updateBooking(id, body);
  }

  @Delete('bookings/:id')
  deleteBooking(@Param('id') id: string) {
    return this.db.deleteBooking(id);
  }
}
