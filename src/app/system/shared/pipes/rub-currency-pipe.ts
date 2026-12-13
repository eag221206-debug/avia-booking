import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'rubCurrency',
  standalone: false
})
export class RubCurrencyPipe implements PipeTransform {
  transform(value: number | undefined): string {
    if (value === undefined || value === null) return '0 ₽';
    return `${value.toLocaleString('ru-RU')} ₽`;
  }
}
