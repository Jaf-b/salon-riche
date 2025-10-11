import {Component, inject, signal} from '@angular/core';
import {MatTableModule} from '@angular/material/table';
import {MatDividerModule} from '@angular/material/divider';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatIconModule} from '@angular/material/icon';
import {MatCardModule} from '@angular/material/card';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {MatDialog} from '@angular/material/dialog';
import {EmployeeDialog} from './dialog-component/employee-dialog';
import {EmployeeListStore} from './store/employee-store';
import {JsonPipe} from '@angular/common';

@Component({
  selector: 'app-employee',
  imports: [
    MatTableModule,
    MatDividerModule,
    MatPaginatorModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  providers: [EmployeeListStore]
  ,
  template: `
    <div class="container">
      <div class="title-container">
        <span class="title">Gestion du Personnels</span>
        <span class="subtitle">supervisér en temps réels le travail que produit chaque employée</span>
      </div>
    </div>

    <div>
      <form>
        <div class="FormContainer">
          <mat-form-field appearance="outline">
            <mat-label>Recherche</mat-label>
            <input
              type="text"
              matInput
              placeholder="Rechercher un employée"
            />
          </mat-form-field>
          <button (click)="OpenAddEmployee()" type="button" style="border-radius: 5px" mat-flat-button>Ajouter un employée</button>
        </div>
      </form>
    </div>
    <mat-card appearance="outlined" style="overflow: auto">
        <div class="example-container mat-elevation-z8">
          <div class="example-table-container">
            <table
              mat-table
              [dataSource]="data()"
              class="example-table"
              matSort
              matSortActive="id"
              matSortDisableClear
              matSortDirection="desc"
            >
              <!-- Number Column -->
              <ng-container matColumnDef="id">
                <th mat-header-cell *matHeaderCellDef>ID</th>
                <td mat-cell *matCellDef="let row">{{ row.id}}</td>
              </ng-container>

              <!-- Title Column -->
              <ng-container matColumnDef="Name">
                <th mat-header-cell *matHeaderCellDef>Nom</th>
                <td mat-cell *matCellDef="let row">{{ row.name }}</td>
              </ng-container>
              <ng-container matColumnDef="adresse">
                <th mat-header-cell *matHeaderCellDef>adresse</th>
                <td mat-cell *matCellDef="let row">{{ row.address }}</td>
              </ng-container>
              <!-- State Column -->
              <ng-container matColumnDef="email">
                <th mat-header-cell *matHeaderCellDef>Email</th>
                <td mat-cell *matCellDef="let row">{{ row.email }}</td>
              </ng-container>
              <ng-container matColumnDef="password">
                <th mat-header-cell *matHeaderCellDef>Password</th>
                <td mat-cell *matCellDef="let row">{{ row.password }}</td>
              </ng-container>

              <!-- Created Column -->
              <ng-container matColumnDef="phone">
                <th mat-header-cell *matHeaderCellDef mat-sort-header disableClear>Téléphone</th>
                <td mat-cell *matCellDef="let row">{{ row.phoneNumber }}</td>
              </ng-container>
              <ng-container matColumnDef="sexe">
                <th mat-header-cell *matHeaderCellDef mat-sort-header disableClear>sexe</th>
                <td mat-cell *matCellDef="let row">{{ row.sexe }}</td>
              </ng-container>

              <ng-container matColumnDef="action">
                <th mat-header-cell *matHeaderCellDef mat-sort-header disableClear>Actions</th>
                <td mat-cell *matCellDef="let row">
                  <div style="display: flex;gap:1rem">
                    <mat-icon>edit</mat-icon>
                    <mat-icon >delete</mat-icon>
                  </div>
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumns"></tr>
            </table>
          </div>
          <mat-divider />
          <mat-paginator
            [length]="resultsLength"
            [pageSize]="30"
            aria-label="Select page of GitHub search results"
          ></mat-paginator>
        </div>
    </mat-card>
  `,
  styles: `
  mat-card,.FormContainer{
    margin: 1rem;
    padding: 0.5rem;
  }
  .FormContainer{
    mat-form-field{
      width: 80%;
      margin-right: 1rem;
    }
  }
  .container{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
  }
  .title-container {
    display:flex;
    flex-direction: column;
    .title{
      font-size:30px
    }
    .subtitle{
      color:gray;
    }
  }
  `
})
export class Employee {
  protected readonly store = inject(EmployeeListStore);
  displayedColumns: string[] = ['id', 'Name','adresse', 'email','password', 'phone', 'sexe', 'action'];
  data = this.store.employees;
  resultsLength = 0;
  dialog = inject(MatDialog);


  OpenAddEmployee () {
   const dialogRef=  this.dialog.open(EmployeeDialog,{
     disableClose:true,
     width:"30rem",
     panelClass: 'my-Dialog',

   })
  }
}
