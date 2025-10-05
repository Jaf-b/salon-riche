import {Component, inject, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Sidenav} from './views/private/shared/sidenav';
import {Toolbar} from './views/private/shared/toolbar';
import {MatDivider} from '@angular/material/divider';
import {Authentication} from './core/services/authentication.service';
import {AuthenticationStore} from './views/private/store/authentication-store';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidenav, Toolbar, MatDivider],
  template: `
    @if (!isAuthenticated()) {
      <router-outlet />
    } @else {
      <app-toolbar/>
      <mat-divider/>
      <app-sidenav/>
    }

  `,
  styles: [],
})
export class App {
  protected readonly title = signal('salon-riche');
  protected readonly store = inject(AuthenticationStore);
  protected readonly isAuthenticated = this.store.isAuthenticated;

}
