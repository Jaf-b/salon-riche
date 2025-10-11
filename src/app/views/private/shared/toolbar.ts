import {Component, EventEmitter, inject, Output} from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {APP_NAME} from '../../../../constant-variable';
import {MatMenuModule} from '@angular/material/menu';
import {Authentication} from '../../../core/services/authentication.service';

@Component({
  selector: 'app-toolbar',
  imports: [MatToolbarModule, MatIconModule, MatButtonModule, MatMenuModule],
  template: `
    <mat-toolbar>
      <button (click)="CloseandOpenSidenav()" matIconButton class="example-icon" aria-label="Example icon-button with menu icon">
        <mat-icon>menu</mat-icon>
      </button>
      <span>{{APP_NAME}}</span>
      <span class="example-spacer"></span>
      <button matIconButton class="example-icon favorite-icon" aria-label="Example icon-button with heart icon">
        <mat-icon>notifications</mat-icon>
      </button>
      <button [matMenuTriggerFor]="menuRef" matIconButton class="example-icon" aria-label="Example icon-button with share icon">
        <mat-icon>account_circle</mat-icon>
      </button>
    </mat-toolbar>
    <mat-menu #menuRef="matMenu">
      <button mat-menu-item [matMenuTriggerFor]="menuRef2">
        <mat-icon class="mat-18">dark_mode</mat-icon>
        Thème
      </button>
      <button (click)="logout()" mat-menu-item>
        <mat-icon class="mat-18">logout</mat-icon>
        Se deconnecter
      </button>
    </mat-menu>
    <mat-menu #menuRef2="matMenu">
      <button mat-menu-item>
        <mat-icon class="mat-18">dark_mode</mat-icon>
        Mode sombre
      </button>
      <button mat-menu-item>
        <mat-icon class="mat-18">light_mode</mat-icon>
        Mode clair
      </button>
    </mat-menu>
  `,
  styles: `
  .example-spacer {
    flex: 1 1 auto;
  }
  `
})
export class Toolbar {
  @Output() sidenav = new EventEmitter<boolean>();
  protected readonly APP_NAME = APP_NAME;
  protected readonly Auth = inject(Authentication);
  isClosed = true;
  logout(){
    this.Auth.logout().then(()=> location.assign('/home'));
  }
  CloseandOpenSidenav(){
    this.sidenav.emit(!this.isClosed);
    this.isClosed = !this.isClosed;
  }
}
