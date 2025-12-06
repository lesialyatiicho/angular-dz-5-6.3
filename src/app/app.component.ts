import { Component } from '@angular/core';
import { CommonModule, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, UpperCasePipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  selected: 'car' | 'plane' | 'ship' | null = null;

  car = {
    name: 'Mercedes-Benz G 63 AMG 6x6',
    weight: 3850,
      length: 5.87,
  };

  plane = {
     name: 'Antonov AN-225 Mriya',
    weight: 285000,
    length: 84,
  };

  ship = {
    name: 'Seawise Giant',
    weight: 657019,
    length:  458,
  };

  select(type: 'car' | 'plane' | 'ship') {
    this.selected = type;
  }
}
