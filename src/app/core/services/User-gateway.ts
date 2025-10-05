import {inject, Injectable} from '@angular/core';
import {collection, deleteDoc, doc, docData, Firestore, getDocs, query, setDoc, where} from '@angular/fire/firestore';
import {UserModel} from '../models/user-model';

@Injectable({
  providedIn: 'root'
})
export class UserGateway {

  FS = inject(Firestore);
  collectionName = "User"

  createID = () => doc(collection(this.FS, this.collectionName)).id;

  GetUser(){
    const CollectionRef = collection(this.FS,this.collectionName);
    return getDocs(CollectionRef)
  }
  GetCurrentUser(uid:string){
    const ref = doc(this.FS,`${this.collectionName}/${uid}`);
    return docData(ref);
  }
  CreateAndUpdate(employee:UserModel){
    const CollectionRef = collection(this.FS,this.collectionName);
    const DocRef = doc(CollectionRef,employee.id);
    return setDoc(DocRef,employee);
  }
  delete(id:string){
    const CollectionRef = collection(this.FS,this.collectionName);
    const DocRef = doc(CollectionRef,id);
    return deleteDoc(DocRef);
  }
}
