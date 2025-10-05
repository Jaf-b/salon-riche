import {inject, Injectable } from '@angular/core';
import {collection, deleteDoc, doc, Firestore, getDocs, setDoc} from '@angular/fire/firestore';
import {ServicesModel} from '../models/services-model';

@Injectable({
  providedIn: 'root'
})

export class ServiceGateway {
  // implémente les fonctions pour faire du crud avec firestore et utilise setDoc pour faire l'ajout et la modification
  FS = inject(Firestore);
  collectionName = "Prestations"

  createID = () => doc(collection(this.FS, this.collectionName)).id;

  getServices(){
    const CollectionRef = collection(this.FS,this.collectionName);
    return getDocs(CollectionRef)
  }

  addService(service: ServicesModel){
    const CollectionRef = collection(this.FS,this.collectionName);
    const DocRef = doc(CollectionRef,service.id);
    return setDoc(DocRef,service);
  }

  updateService(service: ServicesModel){
    const CollectionRef = collection(this.FS,this.collectionName);
    const DocRef = doc(CollectionRef,service.id);
    return setDoc(DocRef,service);
  }

  deleteService(id:string){
    const CollectionRef = collection(this.FS,this.collectionName);
    const DocRef = doc(CollectionRef,id);
    return deleteDoc(DocRef);
  }


}
