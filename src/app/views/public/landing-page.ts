import {Component, inject} from '@angular/core';
import {Toolbar} from './shared/toolbar';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {CommonModule} from '@angular/common';
import {Windows} from '../../core/services/utilities/windows';

@Component({
  selector: 'app-home',
  imports: [
    MatButtonModule,
    MatIconModule,
    Toolbar,
    CommonModule
  ],
  template: `
    <app-public-toolbar/>
    <div class="max-width" id="acceuil" >
      <h1 [ngStyle]="{'font-size': width>=720?'':'35px'}">Coiffure mixte d'exception pour <br>Monsieur ou Madame</h1>
      <p>Découvrez l'art capillaire sans distinction.
        Salon Riche accueille hommes et femmes dans un cadre
        raffiné pour des prestations sur-mesure qui r
        évèlent votre personnalité unique.</p>
      <div class="btn">
        <button mat-flat-button style="display:flex;order: revert">
          <span>Découvrir nos Services</span>
          <mat-icon>arrow_forward</mat-icon>
        </button>
      </div>
    </div>
  `,
  styles: `
    button {
      border-radius: 5px;
    }
    h1{
font-size:60px;
      text-align: center;
      line-height: normal;
    }
    p{
      max-width: 800px;
      margin: 0 auto;
      text-align: center;
      font-size: 20px;
      font-weight: 600;
      line-height: normal;
    }
    .btn{
      width: 100%;
      display: flex;
      justify-content: center;
      margin-top: 2rem;
    }
    .max-width{
      margin-top: 8rem;
    }
    .section2{
      display:flex;
      margin-top: 8rem;
      width: 100%;
      justify-content: center;
      img{
        height:500px
      }
    }
  `
})
export default class LandingPage {
  protected readonly width: number = inject(Windows).width()
}
