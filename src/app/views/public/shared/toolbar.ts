import {Component, inject} from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {APP_NAME} from '../../../../constant-variable';
import {MatDivider} from '@angular/material/divider';
import {RouterLink} from '@angular/router';
import {Windows} from '../../../core/services/utilities/windows';

@Component({
  selector: 'app-public-toolbar',
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatDivider,
    RouterLink,
  ],
  template: `
    <mat-toolbar>
   <div>
     <img src="./logo/cut_5339973.png">
     <span >{{APP_NAME}}</span>
   </div>
      <span class="example-spacer"></span>
      @if (width >= 720) {
        <div>
          <ul>
            <li><a>Acceuil</a></li>
            <li><a>Services</a></li>
            <li><a>A propos</a></li>
            <li><a>Equipes</a></li>
            <li><a>Contact</a></li>
          </ul>
        </div>
      }

      <span class="example-spacer"></span>
      <div>
        <button routerLink="/login" mat-flat-button="" class="example-icon favorite-icon" aria-label="Example icon-button with heart icon">
          Se Connecter
        </button>
        @if (width >= 720) {
        <button mat-stroked-button class="example-icon favorite-icon" aria-label="Example icon-button with heart icon">
          Prendre rendez-vous
        </button>
        }
      </div>
    </mat-toolbar>
    <mat-divider/>

  `,
  styles: `
    .example-spacer {
      flex: 1 1 auto;
    }
    mat-toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    button {
      border-radius: 5px;
    }
    img {
      height: 35px;
      width: 35px;
      object-fit: cover;
    }
    span{
      font-family: 'open', sans-serif;
    }
    ul {
      display: flex;
      gap:1rem;
      list-style-type: none;
      margin: 0;
      padding: 0;
      overflow: hidden;
    }
    li {
    font-size: 1rem;
    font-weight: 600;
    }
    div{
      display: flex;
      gap:1rem;
      align-items: center;
    }

  `
})
export class Toolbar {

  protected readonly APP_NAME = APP_NAME;
  protected readonly width = inject(Windows).width()
}
