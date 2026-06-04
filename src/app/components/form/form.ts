import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {

  isEligible = false;

  productForm = new FormGroup({

    name: new FormControl(''),
    age: new FormControl('',[Validators.required,Validators.min(18)]),
    phone: new FormControl('',[Validators.required,Validators.pattern('^[6-9][0-9]{9$')]),
    email: new FormControl('',[Validators.required,Validators.email]),

  });

  submitForm = () => {
    if(this.productForm.valid)
    {
        this.isEligible = true;
        console.log(this.productForm.value);
        console.log('Eligible');

    }
    else{
      this.isEligible=false;

      console.log('Not Eligible');
    }


  }

}