import { Component } from '@angular/core';
import {MatCard, MatCardContent, MatCardModule} from '@angular/material/card';
import {MatIcon, MatIconModule} from '@angular/material/icon';
import {MatButton, MatButtonModule, MatIconButton} from '@angular/material/button';
import {MatDivider} from '@angular/material/divider';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatSelect, MatSelectModule} from '@angular/material/select';

@Component({
  selector: 'app-caisse',
  imports: [
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
  ],
  template: `
    <div class="container">
      <div class="title-container">
        <span class="title">Gestion Financières</span>
        <span class="subtitle">suivis de revenus,dépenses et bénéfices</span>
      </div>
      <button type="button" mat-flat-button style="border-radius: 5px">
        <mat-icon>add</mat-icon>
        <span>Nouvelle transaction </span>
      </button>
    </div>
    <div class="container2">
      <mat-card appearance="outlined" class="stat-card">
        <mat-card-content>
          <div style="display:flex;flex-direction: column;gap:1rem">
            <span style="color: gray;font-weight: bold">Revenue du Jour</span>
            <span>0 FC </span>
          </div>
          <button type="button" matIconButton>
            <mat-icon>trending_up</mat-icon>
          </button>
        </mat-card-content>

      </mat-card>
      <mat-card appearance="outlined" class="stat-card">
        <mat-card-content>
          <div style="display:flex;flex-direction: column;gap:1rem">
            <span style="color: gray;font-weight: bold">Dépenses du Jour</span>
            <span>0 FC</span>
          </div>
          <button type="button" matIconButton>
            <mat-icon>trending_down</mat-icon>
          </button>
        </mat-card-content>

      </mat-card>
      <mat-card appearance="outlined" class="stat-card">
        <mat-card-content>
          <div style="display:flex;flex-direction: column;gap:1rem">
            <span style="color: gray;font-weight: bold">Revenue du Mois</span>
            <span>0 FC </span>
          </div>
          <button type="button" matIconButton>
            <mat-icon>trending_up</mat-icon>
          </button>
        </mat-card-content>

      </mat-card>
      <mat-card appearance="outlined" class="stat-card">
        <mat-card-content>
          <div style="display:flex;flex-direction: column;gap:1rem">
            <span style="color: gray;font-weight: bold">Dépenses du mois</span>
            <span>0 FC</span>
          </div>
          <button type="button" matIconButton>
            <mat-icon>trending_down</mat-icon>
          </button>
        </mat-card-content>

      </mat-card>
      <mat-card appearance="outlined" class="stat-card">
        <mat-card-content>
          <div style="display:flex;flex-direction: column;gap:1rem">
            <span style="color: gray;font-weight: bold">Bénéfices du mois</span>
            <span>0 FC</span>
          </div>
          <button type="button" matIconButton>
            <mat-icon>paid</mat-icon>
          </button>
        </mat-card-content>

      </mat-card>
    </div>
    <div class="container3">
      <mat-card appearance="outlined">
        <div style="display: flex;align-items: center; padding: 1rem 0;gap:0.3rem;margin-left: 1rem">
          <mat-icon>filter_alt</mat-icon>
          <span>Filtre</span>
        </div>
        <br>
        <mat-card-content>
          <mat-form-field appearance="outline">
            <mat-label>Tous le types</mat-label>
            <mat-select></mat-select>
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Toutes les Modes</mat-label>
            <mat-select></mat-select>
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Date de départ</mat-label>
            <input type="date" matInput>
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Date de Fin</mat-label>
            <input type="date" matInput>
          </mat-form-field>
          <button mat-flat-button style="border-radius: 5px" type="button">Rénitialiser</button>
        </mat-card-content>
      </mat-card>
    </div>
    <div class="container4">
      <mat-card appearance="outlined">
        <mat-card-content>
          <div style="display: flex;flex-direction:column;gap: 1rem;justify-content: center;align-items: center;margin-top: 2.5rem">
            <mat-icon>paid</mat-icon>
            <span>Aucune Transaction</span>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: `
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
    .stat-card{
      width:230px;
      padding:0.5rem;
      mat-card-content{
        display:flex;
        justify-content: space-between;
        align-items: center;
      }
    }
    .container2,.container3,.container4{
      display:flex;
      gap:1rem;
      padding:1rem;
    }
    .container3{
      mat-card{
        width:100%;
      }
    mat-card-content{
      display:flex;
      gap:1rem;
    justify-content: center;
    }
    }
.container4{
 mat-card{
   width: 100%;
   min-height: 200px;
 }
}
  `
})
export class Caisse {

}
