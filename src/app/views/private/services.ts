import {Component, inject} from '@angular/core';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatCard, MatCardContent} from '@angular/material/card';
import {MatDivider} from '@angular/material/divider';
import {MatFormField} from '@angular/material/form-field';
import {MatIcon} from '@angular/material/icon';
import {MatInput, MatLabel} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatDialog} from '@angular/material/dialog';
import {ProductDialog} from './dialog-component/product-dialog';
import {ServicesStore} from './store/services-store';
import {ServicesModel} from '../../core/models/services-model';

@Component({
  selector: 'app-services',
  imports: [
    MatCard,
    MatCardContent,
    MatDivider,
    MatIcon,
    MatButton,
    MatIconButton,
    MatFormField,
    MatInput,
    MatLabel,
    MatSelectModule,
  ],
  template: `
    <div class="container">
      <div class="title-container">
        <span class="title">Prestations</span>
        <span class="subtitle">gérer les prestations de chacun des vos employées en un seul clic</span>
      </div>
      <button (click)="openAddAndEditDialog()" type="button" mat-flat-button style="border-radius: 5px">
        <mat-icon>add</mat-icon>
        <span>Ajouter une prestation</span>
      </button>
    </div>
    <div>
      <form>
        <div class="FormContainer">
          <mat-form-field style="width: 80%" appearance="outline">
            <mat-label>Recherche</mat-label>
            <input
              type="date"
              matInput
              placeholder="Rechercher un employée"
            />
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Filtre</mat-label>
            <mat-select>
              <mat-option value="all">Tous les produits</mat-option>
              <mat-option value="coiffage">Coiffure</mat-option>
              <mat-option value="soins">Esthétique</mat-option>
            </mat-select>
          </mat-form-field>
        </div>
      </form>
    </div>
    <div class="container3">
      <mat-card class="mat-card" appearance="outlined">
        <div style="display: flex;align-items: center; padding: 0.5rem 0;gap:0.3rem">
          <mat-icon>content_cut</mat-icon>
          <span>Coiffure</span>
        </div>
        <mat-divider/>
        <br>
        <mat-card-content style="display:flex;gap:1rem;flex-direction: column;overflow: auto">
          @for (service of services(); track service.id) {
            <mat-card appearance="outlined" (click)="radioInput.checked = true">
                <mat-card-content>
                  <div style="display: flex;justify-content: space-between;align-items: center;gap:0.2rem">
                    <div style="display: flex;gap:0.2rem;align-items: center">
                      <input #radioInput type="radio" name="select">
                      <span>{{ service.name }}</span>
                    </div>

                    <span style="display: flex;align-items: center;gap:0.1rem"><mat-icon>paid</mat-icon> {{ service.price }}</span>
                    <div style="display: flex;align-items: center;gap:0.1rem">
                      <mat-icon>schedule</mat-icon>
                      <span>12h25</span>
                    </div>
                  </div>
                </mat-card-content>
            </mat-card>
          }
        </mat-card-content>
      </mat-card>
      <mat-card class="mat-card" appearance="outlined">
        <div style="display: flex;align-items: center; padding: 0.3rem 0;gap:0.3rem">
          <mat-icon>content_cut</mat-icon>
          <span>Esthétique</span>
        </div>
        <mat-divider/>
        <br>
        <mat-card-content>
          <div class="product-container">
            <div class="mat-card">
              <h3>Manucure</h3>
              <div style="display: flex;justify-content: space-between">
                <span style="color: gray">soin des ongles</span>
                <div>
                  <button matIconButton type="button">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button matIconButton type="button">
                    <mat-icon>delete</mat-icon>
                  </button>
                </div>
              </div>
              <div
                style="display: grid;grid-template-columns: 25% 25% 25% 25% ;grid-template-rows: 50%;grid-gap: 1rem 1rem ">
                <div style="display: flex;flex-direction: column;justify-content: center;gap:0.5rem">
                  <span style="color: green">15000FC</span>
                </div>
                <div style="display: flex;flex-direction: column;justify-content: center;gap:0.5rem">
                  <span>10000FC</span>
                </div>

              </div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>

    </div>
  `,
  styles: `
    .container3 {
      padding: 1rem;
      margin: 1rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      .mat-card{
        min-height:200px;
        height: 300px;
        padding:0.5rem;
      }
    }
    .container{
      padding: 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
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

    .FormContainer{
      margin: 1rem;
      padding: 1rem;
      display: flex;
      justify-content: center;
      align-items: center;
      gap:1rem;
    }
  `,
  providers:[ServicesStore]
})
export class Services {
  private readonly dialog = inject(MatDialog);
  private readonly store = inject(ServicesStore);
  services = this.store.services;

  openAddAndEditDialog(): void {
    const dialogRef = this.dialog.open(ProductDialog, {
      width: '35rem',
    }).afterClosed().subscribe(()=> this.store.getServices() );
  }


}
