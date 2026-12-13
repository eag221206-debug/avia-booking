import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appDropdown]',
  exportAs: 'appDropdown',
  standalone: false
})
export class Dropdown {
  @HostBinding('class.show') isOpen = false;

  @HostListener('click') onClick(): void {
    this.isOpen = !this.isOpen;
  }
}
