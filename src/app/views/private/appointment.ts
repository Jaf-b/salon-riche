import { Component } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCard, MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-appointment',
  imports: [MatButtonModule, MatCardModule, MatIconModule],
  template: `
    <div class="container">
      <div class="title-container">
        <span class="title">Rendez-vous</span>
        <span class="subtitle">gestion du planning et des reservations</span>
      </div>
      <button type="button" mat-flat-button style="border-radius: 5px">
        <mat-icon>add</mat-icon>
        <span>Nouveau RDV</span>
      </button>
    </div>
  <div class="container2">

  </div>
    <div class="container3">
            <mat-card appearance="outlined">
                <mat-card-content>
                    <div style="display: flex;flex-direction:column;gap: 1rem;justify-content: center;align-items: center;margin-top: 2.5rem">
                        <mat-icon>calendar_today</mat-icon>
                        <span>Aucun Rendez-vous</span>
                    </div>
                </mat-card-content>
            </mat-card>
    </div>`,
  styles: `
    .container,.container2, .container3{
      padding: 1rem;
    }
    .container{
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
    .container3{
      mat-card{
        min-height: 200px;
      }
      mat-card-content{
        display:flex;
        justify-content: center;
        align-items: center;
      }
    }
  `
})
export class Appointment {

}
