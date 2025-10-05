import {Component, inject} from '@angular/core';
import {MatDialogModule} from '@angular/material/dialog';
import {MatDivider} from '@angular/material/divider';
import {MatButtonModule} from '@angular/material/button';
import { MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import {CommonModule, NgStyle} from '@angular/common';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {ServicesStore} from '../store/services-store';
import {ServicesModel} from '../../../core/models/services-model';

interface service{
  id :string ;
  name:string;
  price:string;
}


@Component({
  selector: 'app-product',
  imports: [MatDialogModule, MatDivider, MatButtonModule, MatCardModule, MatIconModule, CommonModule],
  providers:[ServicesStore],
  template: `
    <h1 mat-dialog-title>Ajouter une Préstation</h1>
    <mat-divider/>
    <mat-dialog-content style="display: flex; flex-direction: column; gap: 1rem;">

        @for (service of services; track service.id) {
            <mat-card appearance="outlined" (click)="radio.checked=true;SelectService(service)" style="cursor: pointer;">
                <mat-card-content >
                    <div style="display: flex; justify-content: space-between;align-items: center;">
                      <div style="display: flex;gap:1rem;align-items: center;">
                        <input  #radio type="radio" name="checked" id="checked">
                            <mat-icon>content_cut</mat-icon>
                            <span>{{service.name}}</span>
                        </div>
                        prix: {{ service.price }}FC
                    </div>
                </mat-card-content>
            </mat-card>
        }
    </mat-dialog-content>
    <br>
    <mat-divider/>
    <mat-dialog-actions>
        <button mat-dialog-close mat-stroked-button>Annuler</button>
        <button mat-flat-button mat-dialog-close (click)="addService(SelectedService)">Ajouter</button>
    </mat-dialog-actions>
  `,
  styles: `

  `
})
export class ProductDialog {
  services:service[] = [
     {
       id: "",
       name: 'Coiffure pour homme',
       price: "5000"
     },
     {
       id: "",
       name: 'Coiffure pour femme',
       price: "9000"
     }
  ]

SelectedService!:service;
  store= inject(ServicesStore)

  SelectService(Service:service){
    this.SelectedService = Service;
  }
  addService(service: ServicesModel) {
    this.store.addService(service);
  }

  updateService(service: ServicesModel) {
    this.store.updateService(service);
  }


}
