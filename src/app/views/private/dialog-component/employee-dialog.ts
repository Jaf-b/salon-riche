import {Component, Inject, inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog, MatDialogModule} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatDivider} from '@angular/material/divider';
import {MatRadioModule} from '@angular/material/radio';
import {MatSnackBar} from '@angular/material/snack-bar';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {UserModel} from '../../../core/models/user-model';
import {MatSelect, MatSelectModule} from '@angular/material/select';
import {UserGateway} from '../../../core/services/User-gateway';
import {EmployeeListStore} from '../store/employee-store';
@Component({
  selector: 'app-employee-dialog',
  imports: [MatRadioModule, MatDialogModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatDivider, MatSelectModule, ReactiveFormsModule],
  template: `
        <h1 matDialogTitle>{{isData? "Ajouter":"Modifier" }} un Employée</h1>
        <mat-divider/>
        <mat-dialog-content>
          <form [formGroup]="EmployeeForm">
            @let controls = EmployeeForm.controls;
              <div>
                <mat-form-field appearance="outline" floatLabel="always">
                  <mat-label>Nom Complet</mat-label>
                  <input  formControlName="name" matInput type="text" placeholder="ex:benedict" >
                  @if (controls.name.hasError("required")) {
                    <mat-error>ces champs est requis</mat-error>
                  }
                </mat-form-field>
                <mat-form-field appearance="outline" floatLabel="always">
                  <mat-label>Numéro de téléphone</mat-label>
                  <input  formControlName="phoneNumber" matInput type="text" placeholder="ex:09854697845" >
                  @if (controls.phoneNumber.hasError("required")) {
                    <mat-error>ces champs est requis</mat-error>
                  }
                </mat-form-field>
              </div>
            <mat-radio-group  formControlName="sexe" aria-label="Select an option">
              <mat-label> Sexe:</mat-label>
              <mat-radio-button value="Homme">Homme</mat-radio-button>
              <mat-radio-button value="Femme">Femme</mat-radio-button>
              @if (controls.sexe.hasError("required")) {
                <mat-error>ces champs est requis</mat-error>
              }
            </mat-radio-group>
              <mat-form-field appearance="outline" floatLabel="always">
                  <mat-label>Adresse</mat-label>
                  <textarea formControlName="address" matInput placeholder="ex:avenue saio quartier ndendere Bukavu/Sud-kivu"></textarea>
                @if (controls.address.hasError("required")) {
                  <mat-error>ces champs est requis</mat-error>
                }
              </mat-form-field>
              <mat-form-field appearance="outline" floatLabel="always">
                  <mat-label>Email</mat-label>
                  <input formControlName="email"  matInput type="email" placeholder="ex:benedict" >
                @if (controls.email.hasError("required")) {
                  <mat-error>ces champs est requis</mat-error>
                }
                @if (controls.email.hasError("email")) {
                  <mat-error>email invalid</mat-error>
                }
              </mat-form-field>
              <mat-form-field appearance="outline" >
                  <mat-label>Password</mat-label>
                  <input formControlName="password"  matInput type="password" >
                @if (controls.password.hasError("required")) {
                  <mat-error>ces champs est requis</mat-error>
                }
              </mat-form-field>
            <mat-form-field appearance="outline" >
              <mat-label>Type</mat-label>
             <mat-select formControlName="type" >
               <mat-option value="SuperAdmin">SuperAdmin</mat-option>
               <mat-option value="Admin">Admin</mat-option>
               <mat-option value="User">User</mat-option>
             </mat-select>
              @if (controls.type.hasError("required")) {
                <mat-error>ces champs est requis</mat-error>
              }
            </mat-form-field>
          </form>
        </mat-dialog-content>
        <mat-divider/>
        <mat-dialog-actions>
            <button mat-stroked-button type="button" matDialogClose>Fermer</button>
            <button mat-flat-button type="submit" (click)="onSubmit()">Ajouter</button>
        </mat-dialog-actions>
`,
  styles: `
    form{
      display:flex;
      flex-direction:column;
      gap:0.5rem;
      div{
        display:grid;
        grid-template-columns:1fr 1fr;
        column-gap:1rem;
      }
    }

  `,
  providers: [EmployeeListStore]
})
export class EmployeeDialog {
  snackbar = inject(MatSnackBar);
  isData = false;
  Dialog = inject(MatDialog);
  fb = inject(FormBuilder);
  gateway = inject(UserGateway)
  store = inject(EmployeeListStore)
  EmployeeForm = this.fb.nonNullable.group({
    name: ['',Validators.required],
    phoneNumber: ['',[Validators.required, Validators.pattern(/^\d+$/)]],
    address: ['',Validators.required],
    sexe : ['Homme',Validators.required],
    email: ['',[Validators.required,Validators.email]],
    password: ['',Validators.required],
    type: ['',Validators.required],
  })

  constructor(@Inject(MAT_DIALOG_DATA) private data: UserModel) {
  }
  ngOnInit(): void {
    if (this.data) {
      this.EmployeeForm.patchValue(this.data);
    }
  }
  onSubmit() {
    this.EmployeeForm.markAllAsTouched();
    if(this.EmployeeForm.valid){
      if(this.data){
        this.isData = true;
        const id = this.data.id;
        const Employeedata = this.EmployeeForm.getRawValue();
        const employee:UserModel = {id,...Employeedata}
        this.store.AddEmployee(employee).then(e=> this.snackbar.open('employée modifier avec succès', 'ok', {
          horizontalPosition: 'right',
          verticalPosition: 'top',
          duration: 5,
        }))
      }
      const Employeedata = this.EmployeeForm.getRawValue();
      const employee:UserModel = {...Employeedata}
      this.store.AddEmployee(employee).then(e=> this.snackbar.open('employée creer avec succès', 'ok', {
        horizontalPosition: 'right',
        verticalPosition: 'top',
        duration: 5,
      }))

    }
    this.Dialog.closeAll()
  }

}
