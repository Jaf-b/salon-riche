import {Component, inject} from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {APP_NAME} from '../../../constant-variable';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthenticationStore} from '../private/store/authentication-store';
import {Authentication} from '../../core/services/authentication.service';

@Component({
  selector: 'app-login',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
  ],
  template: `
   <div class="container">
     <mat-card>
        <div class="header-container">
          <div class="header">
            <img src="./logo/cut_5339973.png" alt="" srcset="">
          </div>
          <mat-card-title>
            <span style="font-weight: bold">{{APP_NAME}}</span>
          </mat-card-title>
          <mat-card-subtitle>
            <span style="font-size: 14px">connecter-vous pour accéder à votre salon</span>
          </mat-card-subtitle>
          <br>
        </div>
       <form [formGroup]="LoginForm">
         @let controls = LoginForm.controls;
         <mat-form-field appearance="outline" floatLabel="always">
           <mat-label>Email</mat-label>
           <input formControlName="email" type="email" matInput placeholder="ex:Jafred@gmail.com">
           @if (controls.email.hasError("required")) {
             <mat-error>ces champs est requis</mat-error>
           }
           @if (controls.email.hasError("required")) {
             <mat-error>Email invalid</mat-error>
           }
         </mat-form-field>
         <mat-form-field appearance="outline">
           <mat-label>Password</mat-label>
           <input formControlName="password" type="password" matInput>
           @if (controls.password.hasError("required")) {
             <mat-error>ces champs est requis</mat-error>
           }
           @if (controls.password.hasError("minLength")) {
             <mat-error>ces champs requiert au minimum 6 lettre</mat-error>
           }
         </mat-form-field>
       </form>
       <button (click)="login()" mat-flat-button type="submit">Se connecter</button>
     </mat-card>
   </div>
  `,
  styles: `
  form{
    display: flex;
    flex-direction: column;
  }
  mat-card{
    width: 25%;
    padding:0.75rem;
    background-color: var(--mat-sys-surface);

  }
  .container{
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  img{
    width: 40px;
    height: 40px;
  }
  .header{
    width: 60px;
    height:60px;
    border-radius:100%;
    background-color: var(--mat-sys-primary);
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .header-container{
    display: flex;
    flex-direction: column;
    align-items: center;
    gap:0.5rem
  }
  `,
  providers:[AuthenticationStore]
})
export class Login {
  fb = inject(FormBuilder);
  protected readonly APP_NAME = APP_NAME;
  isAuthenticated = inject(Authentication).isAuthenticated;
  store = inject(AuthenticationStore)
  LoginForm = this.fb.nonNullable.group({
    email : ['',[Validators.email,Validators.required]],
    password : ['',[Validators.required,Validators.minLength(8)]]
  })

  login() {
    this.LoginForm.markAsTouched()
    if(this.LoginForm.valid){
  const data= this.LoginForm.getRawValue()
      this.store.login(data.email,data.password)
      this.isAuthenticated = this.store.isAuthenticated();
      console.log(this.isAuthenticated)
    }
  }
}
