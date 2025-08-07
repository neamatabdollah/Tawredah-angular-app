import { Component, inject } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabelModule } from 'primeng/floatlabel';
import { FormBuilder, FormGroup, Validators ,FormsModule} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { PasswordModule } from 'primeng/password';

@Component({
  selector: 'app-login.page',
  imports: [InputTextModule,FloatLabelModule,CommonModule,ReactiveFormsModule,FormsModule,PasswordModule],
  templateUrl: './login.page.html',
  styleUrl: './login.page.css'
})
export class LoginPage {
fb=inject(FormBuilder);
loginForm!:FormGroup;

ngOnInit(){
this.loginForm= this.fb.group({
email:['',[Validators.required,Validators.email]],
password:['',[Validators.required]],
})
}

submit(){
if (this.loginForm.valid) {
      console.log(this.loginForm.value);
    } else {
      this.loginForm.markAllAsTouched();
    }  
}
}
