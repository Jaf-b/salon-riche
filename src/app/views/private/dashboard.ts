import { Component } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatDivider} from '@angular/material/divider';

@Component({
  selector: 'app-dashboard',
  imports: [
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatDivider,
  ],

  template: `
  <div class="container">
  <div class="title-container">
    <span class="title">Tableau de bord</span>
    <span class="subtitle">vue d'ensemble de votre salon - le 27-09-2025</span>
  </div>
</div>
<div class="container2">
    <mat-card appearance="outlined" class="stat-card">
        <mat-card-content>
          <div style="display:flex;flex-direction: column;gap:1rem">
            <span style="color: gray;font-weight: bold">Revenue du Jour</span>
            <span>0 FC </span>
          </div>
          <button type="button" matIconButton>
            <mat-icon>paid</mat-icon>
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
        <span style="color: gray;font-weight: bold">Total Clients</span>
        <span>0 </span>
      </div>
      <button type="button" matIconButton>
        <mat-icon>group</mat-icon>
      </button>
    </mat-card-content>

  </mat-card>
  <mat-card appearance="outlined" class="stat-card">
    <mat-card-content>
      <div style="display:flex;flex-direction: column;gap:1rem">
        <span style="color: gray;font-weight: bold">RDV Aujourd'hui</span>
        <span>0 </span>
      </div>
      <button type="button" matIconButton>
        <mat-icon>calendar_today</mat-icon>
      </button>
    </mat-card-content>

  </mat-card>
</div>
<div class="container3">
    <mat-card class="main-container" appearance="outlined">
        <div style="display: flex;align-items: center; padding: 0.3rem 0;gap:0.3rem">
            <mat-icon>schedule</mat-icon>
            <span>Rendez-vous récents</span>
        </div>
        <mat-divider/>
        <br>
        <mat-card-content>
            <span style="color: gray">Aucun rendez-vous</span>
        </mat-card-content>
    </mat-card>
    <mat-card class="main-container" appearance="outlined">
        <div style="display: flex;align-items: center; padding: 0.3rem 0;gap:0.3rem">
            <mat-icon>move_to_inbox</mat-icon>
            <span>Actions Rapides</span>
        </div>
        <mat-divider/>
        <br>
        <mat-card-content style="display: flex;gap:0.5rem;flex-direction: column">
          <div class="raccourcis_container" style="display: flex;gap:1rem">
            <mat-card appearance="outlined">
              <mat-card-content>
                <div style="display: flex;flex-direction: column;justify-content: center;align-items: center;gap: 0.5rem">
                  <mat-icon>calendar_today</mat-icon>
                  <span>Nouveau RDV</span>
                </div>
              </mat-card-content>
            </mat-card>
            <mat-card  appearance="outlined">
              <mat-card-content>
                <div style="display: flex;flex-direction: column;justify-content: center;align-items: center;gap: 0.5rem">
                  <mat-icon>content_cut</mat-icon>
                  <span>Nouvelles Préstations</span>
                </div>
              </mat-card-content>
            </mat-card>
          </div>
          <div class="raccourcis_container" style="display: flex;gap:1rem">
            <mat-card  appearance="outlined">
              <mat-card-content>
                <div style="display: flex;flex-direction: column;justify-content: center;align-items: center;gap: 0.5rem">
                  <mat-icon>paid</mat-icon>
                  <span>Nouvelle transaction</span>
                </div>
              </mat-card-content>
            </mat-card>
            <mat-card  appearance="outlined">
              <mat-card-content >
                <div style="display: flex;flex-direction: column;justify-content: center;align-items: center;gap: 0.5rem">
                  <mat-icon>inventory</mat-icon>
                  <span>Nouveau Produit</span>
                </div>
              </mat-card-content>
            </mat-card>
          </div>

        </mat-card-content>
    </mat-card>

</div>

  `,
  styles: `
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
  .container{
    padding: 1rem;
  }
  .container2,.container3{
    padding:1rem;
    display:flex;
    gap:1rem;
    justify-content: center;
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
  .container3{
    flex-wrap: wrap-reverse;
    .main-container{
      min-width: 50vh;
     width:78vh;
      padding:0.5rem;
      mat-card-content{
        display:flex;
      }
    }
  }
  .raccourcis_container{
    mat-card{width:30vh}
  }
  `
})
export class Dashboard {
  protected readonly Date = Date;
}
