import { Component } from '@angular/core';
import {MatDivider} from '@angular/material/divider';
import {Sidenav} from './shared/sidenav';
import {Toolbar} from './shared/toolbar';

@Component({
  selector: 'app-admin',
  imports: [
    MatDivider,
    Sidenav,
    Toolbar
  ],
  template: `
    <app-toolbar (sidenav)="CloseandOpenSidenav($event)" />
    <mat-divider/>
    <app-sidenav [isOpened]="isClosed"/>
  `,
  styles: ``
})
export default class Admin {

  isClosed = false;

  CloseandOpenSidenav(event:boolean) {
    this.isClosed = event;
  }

}
