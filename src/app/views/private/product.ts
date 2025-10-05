import {Component, inject} from '@angular/core';
import {MatCard, MatCardContent} from '@angular/material/card';
import {MatDivider} from '@angular/material/divider';
import {MatIcon} from '@angular/material/icon';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatFormField} from '@angular/material/form-field';
import {MatInput, MatLabel} from '@angular/material/input';
import {MatSelect, MatSelectModule} from '@angular/material/select';
import {ProductDialog} from './dialog-component/product-dialog';
import {MatDialog} from '@angular/material/dialog';

@Component({
  selector: 'app-product',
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
        <span class="title">Produits</span>
        <span class="subtitle">gérer les produits de votre salon en un seul clic</span>
      </div>
      <button (click)="openDialog()" type="button" mat-flat-button style="border-radius: 5px">
        <mat-icon>add</mat-icon>
        <span>Ajouter un produit</span>
      </button>
    </div>
    <div>
      <form>
        <div class="FormContainer">
          <mat-form-field style="width: 80%" appearance="outline">
            <mat-label>Recherche</mat-label>
            <input
              type="text"
              matInput
              placeholder="Rechercher un employée"
            />
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Filtre</mat-label>
            <mat-select>
              <mat-option value="all">Tous les produits</mat-option>
              <mat-option value="coiffage">Coiffage</mat-option>
              <mat-option value="soins">Soins de cheveux</mat-option>
            </mat-select>
          </mat-form-field>
        </div>
      </form>
    </div>
    <div class="container3">
      <mat-card appearance="outlined">
        <div style="display: flex;align-items: center; padding: 0.5rem 0;gap:0.3rem">
          <mat-icon></mat-icon>
          <span>Coiffage</span>
        </div>
        <mat-divider/>
        <br>
        <mat-card-content>
          <div class="product-container">
            <div class="mat-card" >
              <h3>Gel coiffant</h3>
              <div style="display: flex;justify-content: space-between">
                <span style="color: gray">gel fixation forte</span>
                <div>
                  <button matIconButton type="button">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button matIconButton type="button">
                    <mat-icon>delete</mat-icon>
                  </button>
                </div>
              </div>
              <div style="display: grid;grid-template-columns: 25% 25% 25% 25% ;grid-template-rows: 50%;grid-gap: 1rem 1rem ">
                <div style="display: flex;flex-direction: column;justify-content: center;gap:0.5rem">
                  <span>Prix de vente</span>
                  <span style="color: green">15000FC</span>
                </div>
                <div style="display: flex;flex-direction: column;justify-content: center;gap:0.5rem">
                  <span>Prix d'achat</span>
                  <span>10000FC</span>
                </div>
                <div style="display: flex;flex-direction: column;justify-content: center;gap:0.5rem">
                  <span>Stock actuel</span>
                  <span>15/unit</span>
                </div>
                <div style="display: flex;flex-direction: column;justify-content: center;gap:0.5rem">
                  <span>Marge</span>
                  <span style="color: blue">100%</span>
                </div>

              </div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
      <mat-card appearance="outlined">
        <div style="display: flex;align-items: center; padding: 0.3rem 0;gap:0.3rem">
          <mat-icon></mat-icon>
          <span>Soins de cheveux</span>
        </div>
        <mat-divider/>
        <br>
        <mat-card-content>
          <div class="product-container">
            <div class="mat-card" >
                <h3>Gel coiffant</h3>
                <div style="display: flex;justify-content: space-between">
                  <span style="color: gray">gel fixation forte</span>
                  <div>
                    <button matIconButton type="button">
                      <mat-icon>edit</mat-icon>
                    </button>
                    <button matIconButton type="button">
                      <mat-icon>delete</mat-icon>
                    </button>
                  </div>
                </div>
                <div style="display: grid;grid-template-columns: 25% 25% 25% 25% ;grid-template-rows: 50%;grid-gap: 1rem 1rem ">
                  <div style="display: flex;flex-direction: column;justify-content: center;gap:0.5rem">
                    <span>Prix de vente</span>
                    <span style="color: green">15000FC</span>
                  </div>
                  <div style="display: flex;flex-direction: column;justify-content: center;gap:0.5rem">
                    <span>Prix d'achat</span>
                    <span>10000FC</span>
                  </div>
                  <div style="display: flex;flex-direction: column;justify-content: center;gap:0.5rem">
                    <span>Stock actuel</span>
                    <span>15/unit</span>
                  </div>
                  <div style="display: flex;flex-direction: column;justify-content: center;gap:0.5rem">
                    <span>Marge</span>
                    <span style="color: blue">100%</span>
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
    mat-card{
      min-height:200px;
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
  .product-container{
    mat-card{
      border-radius: 0;
      padding:0.1rem;
      margin: 0;
      width: 100%;
      height:fit-content;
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
  `
})
export class Product {

  private readonly dialog = inject(MatDialog);

  openDialog(): void {
    const dialogRef = this.dialog.open(ProductDialog, {
      width: '250px',
    });
  }
}
