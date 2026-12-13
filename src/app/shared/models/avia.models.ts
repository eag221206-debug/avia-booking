import { SeatClass, UserRole } from '../types/avia.types';

export function LogEntity(constructorFn: Function) {
  console.log(`[System Log]: Инициализирован класс модели ${constructorFn.name}`);
}

export interface IFlight {
  id?: number | string;
  flightNumber: string;
  from: string;
  to: string;
  date: string;
  time: string;
  price: number;
  seats: number;
}

export interface IBooking {
  id?: number | string;
  userId: number | string;
  flightId: number | string;
  passengerName: string;
  passport: string;
  seatClass: SeatClass | string;
  seatPosition?: string;
  tripType?: string;
  returnDate?: string;
  totalPrice?: number;
  status: string;
}

@LogEntity
export class User {
  constructor(
    public email: string,
    public password: string,
    public name: string,
    public role: UserRole | string = UserRole.User,
    public id?: number | string
  ) {}
}

export class BaseTicket {
  constructor(
    public flightNumber: string,
    protected basePrice: number
  ) {}

  public getPrice(): number {
    return this.basePrice;
  }
}

export class PromoTicket extends BaseTicket {
  constructor(flightNumber: string, basePrice: number) {
    super(flightNumber, basePrice);
  }

  public applyDiscount(percent: number): number {
    this.basePrice = Math.round(this.basePrice - (this.basePrice * percent) / 100);
    return this.basePrice;
  }
}

export class Message {
  constructor(
    public type: string,
    public text: string
  ) {}
}
