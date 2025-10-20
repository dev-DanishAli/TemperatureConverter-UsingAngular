import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('temperature-converter');

 fromUnit = signal('Celsius');
toUnit = signal('Fahrenheit');
inputValue = signal('');
result = signal('');

setInput(event: Event) {
  const target = event.target as HTMLInputElement;
  const value = target.value.trim();

  this.inputValue.set(value);

  if (value === '') {
    this.result.set('');
  }
}

setFromUnit(event: Event) {
  const target = event.target as HTMLSelectElement;
  this.fromUnit.set(target.value);
}

setToUnit(event: Event) {
  const target = event.target as HTMLSelectElement;
  this.toUnit.set(target.value);
}

convertTemp() {
  const value = parseFloat(this.inputValue());

  if (isNaN(value)) {
    this.result.set('Please enter a valid number');
    return;
  }

  const from = this.fromUnit();
  const to = this.toUnit();

  if (from === to) {
    this.result.set('Both units are same, no conversion needed!');
    return;
  }

  let output: number = 0;

  if (from === 'Celsius' && to === 'Fahrenheit') output = (value * 9) / 5 + 32;
  else if (from === 'Fahrenheit' && to === 'Celsius') output = ((value - 32) * 5) / 9;
  else if (from === 'Celsius' && to === 'Kelvin') output = value + 273.15;
  else if (from === 'Kelvin' && to === 'Celsius') output = value - 273.15;
  else if (from === 'Fahrenheit' && to === 'Kelvin') output = ((value - 32) * 5) / 9 + 273.15;
  else if (from === 'Kelvin' && to === 'Fahrenheit') output = ((value - 273.15) * 9) / 5 + 32;

  this.result.set(`${value}° ${from} = ${output.toFixed(2)}° ${to}`);
}



}
