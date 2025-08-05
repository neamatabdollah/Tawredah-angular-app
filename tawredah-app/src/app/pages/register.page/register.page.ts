import { Component, inject } from '@angular/core';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { FormArray, FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { PasswordModule } from 'primeng/password';
import { RegisterService } from './register.service/register-service';
import { ReactiveFormsModule } from '@angular/forms';
import "primeicons/primeicons.css";



@Component({
  selector: 'app-register.page',
  standalone: true,
  templateUrl: './register.page.html',
  styleUrl: './register.page.css',
  imports: [
    InputTextModule,
    FloatLabelModule,
    FormsModule,
    PasswordModule,
    ReactiveFormsModule
  ]
})
export class RegisterPage {
  fb=inject(FormBuilder);
  registerForm!:FormGroup;
  registerService=inject(RegisterService)

  ngOnInit(){
    this.registerForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName:['',[Validators.required]],
      email:['',[Validators.required,Validators.email]],
      personalPhoneNumber:['',[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)]],
      password:['',[Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]],
      confirmPassword:['',[Validators.required]],
      businessName:['',[Validators.required]],
      businessPhoneNumber:['',[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)]],
      addresses:this.fb.array([
        this.createAddressGroup()
      ]) 
    },
    {Validators:this.registerService.confirmPasswordValidator('password','confirmPassword')}
  );

  }

  createAddressGroup():FormGroup{
  return this.fb.group({
    id:[Date.now()],
    governorate:['',[Validators.required]],
    city:['',[Validators.required]],
    street:['',[Validators.required]],
    building:['',[Validators.required]]
  })
}

get addresses():FormArray{
  return this.registerForm.get('addresses') as FormArray;
}


removeAddress(index:number){
this.addresses.removeAt(index);
}

addAddress(){
  this.addresses.push(this.createAddressGroup());
}


submit(){
  if (this.registerForm.valid) {
      console.log(this.registerForm.value);
    } else {
      this.registerForm.markAllAsTouched();
    }  
}
}

