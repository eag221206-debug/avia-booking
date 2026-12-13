import { Injectable } from '@nestjs/common';

@Injectable()
export class DatabaseService {
  private jsonServerIP = 'http://localhost:3001';

  // --- USERS ---
  async getUsers(email?: string) {
    const url = email
      ? `${this.jsonServerIP}/users?email=${encodeURIComponent(email)}`
      : `${this.jsonServerIP}/users`;
    const res = await fetch(url);
    return res.json();
  }

  async createUser(user: any) {
    const res = await fetch(`${this.jsonServerIP}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    });
    return res.json();
  }

  // --- FLIGHTS ---
  async getFlights() {
    const res = await fetch(`${this.jsonServerIP}/flights`);
    return res.json();
  }

  async getFlightById(id: string) {
    const res = await fetch(`${this.jsonServerIP}/flights/${id}`);
    return res.json();
  }

  async createFlight(flight: any) {
    const res = await fetch(`${this.jsonServerIP}/flights`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(flight),
    });
    return res.json();
  }

  async updateFlight(id: string, flight: any) {
    const res = await fetch(`${this.jsonServerIP}/flights/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(flight),
    });
    return res.json();
  }

  async deleteFlight(id: string) {
    const res = await fetch(`${this.jsonServerIP}/flights/${id}`, {
      method: 'DELETE',
    });
    return res.json();
  }

  // --- BOOKINGS ---
  // --- BOOKINGS ---
  async getBookings(userId?: string) {
    const res = await fetch(`${this.jsonServerIP}/bookings`);
    const allBookings = await res.json();
    if (!userId) {
      return allBookings;
    }
    return allBookings.filter((b: any) => String(b.userId) === String(userId));
  }

  async createBooking(booking: any) {
    const res = await fetch(`${this.jsonServerIP}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(booking),
    });
    return res.json();
  }

  async updateBooking(id: string, booking: any) {
    const res = await fetch(`${this.jsonServerIP}/bookings/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(booking),
    });
    return res.json();
  }

  async deleteBooking(id: string) {
    const res = await fetch(`${this.jsonServerIP}/bookings/${id}`, {
      method: 'DELETE',
    });
    return res.json();
  }
}
