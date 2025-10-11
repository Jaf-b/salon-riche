import {Component, inject, Input} from '@angular/core';
import {MatSidenavModule} from '@angular/material/sidenav';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {MatMenuItem} from '@angular/material/menu';
import {Windows} from '../../../core/services/utilities/windows';
import {MEDIUM_WIDTH, MIN_WIDTH} from '../../../../constant-variable';

@Component({
  selector: 'app-sidenav',
  imports: [MatSidenavModule, RouterOutlet, MatIconModule,
    MatMenuItem, RouterLink, RouterLinkActive,],
  template: `
    <mat-drawer-container class="example-container">
      <mat-drawer [mode]="width() >= minWidth ?'side':'over'" [opened]="width() >= minWidth || isOpened">
        <div>
          <a mat-menu-item routerLink="/admin/dashboard" routerLinkActive="active-link">
            <mat-icon>view_cozy</mat-icon>
            <span>Tableau de bord</span>
          </a>
          <a mat-menu-item routerLink="/admin/appointments" routerLinkActive="active-link">
            <mat-icon>calendar_today</mat-icon>
            <span>Rendez-vous</span>
          </a>
          <a mat-menu-item routerLink="/admin/caisse" routerLinkActive="active-link">
            <mat-icon>credit_card</mat-icon>
            <span>Caisse</span>
          </a>
          <a mat-menu-item routerLink="/admin/employees" routerLinkActive="active-link">
            <mat-icon>person</mat-icon>
            <span>Employées</span>
          </a>
          <a mat-menu-item routerLink="/admin/products" routerLinkActive="active-link">
            <mat-icon>inventory_2</mat-icon>
            <span>Produit</span>
          </a>
          <a mat-menu-item routerLink="/admin/services" routerLinkActive="active-link">
            <mat-icon>content_cut</mat-icon>
            <span>Prestation</span>
          </a>

          <a mat-menu-item routerLink="/admin/reports" routerLinkActive="active-link">
            <mat-icon>description</mat-icon>
            <span>Rapports</span>
          </a>
          <a mat-menu-item routerLink="/admin/settings" routerLinkActive="active-link">
            <mat-icon>settings</mat-icon>
            <span>Paramètres</span>
          </a>
        </div>
      </mat-drawer>
      <mat-drawer-content>
        <router-outlet/>
      </mat-drawer-content>
    </mat-drawer-container>
  `,
  styles: `
    mat-drawer-container {
      height: calc(100vh - 65px);
      display: flex;
      flex-direction: column;
    }

    mat-drawer {
      width: 220px;
      border-right: 1px solid var(--mat-sys-outline-variant);
      border-radius: 0;
    }

    .active-link {
      background-color: var(--mat-sys-outline-variant);
    }

    .active {
      background-color: var(--mat-sys-outline-variant);
    }

    a {
      display: flex;
      align-items: center;
    }
  `
})
export class Sidenav {
  readonly mediumWidth = MEDIUM_WIDTH;
  readonly minWidth = MIN_WIDTH;
  width = inject(Windows).width
  @Input() isOpened = true
}
