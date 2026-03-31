import { Component,  EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestInput } from '../invest-input.model';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.html',
  styleUrl: './user-input.css',
})
export class UserInput {
  @Output() calculate = new EventEmitter<InvestInput>();

  enteredInitialInvestment ='0';
  enteredAnnualInvestment ='0';
  enteredExpectedReturn ='0';
  enteredDuration ='10';

  
  onSubmit() {
    console.log('Form submitted!');
    console.log('Initial Investment:', this.enteredInitialInvestment);
    this.calculate.emit({
      initialInvestment: +this.enteredInitialInvestment,
      annualInvestment: +this.enteredAnnualInvestment,
      expectedReturn: +this.enteredExpectedReturn,
      duration: +this.enteredDuration,
    });
  }

}
