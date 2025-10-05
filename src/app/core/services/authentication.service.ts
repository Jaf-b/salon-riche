import {inject, Injectable, signal} from '@angular/core';
import {Auth,user, authState, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut} from '@angular/fire/auth';
import {toSignal} from '@angular/core/rxjs-interop';
import {map} from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class Authentication {
private readonly auth = inject(Auth);
userAuthState = authState(this.auth);
isAuthenticated = false;
CurrentUser = user(this.auth);

  AddNewUSer(email:string,password:string) {
  return createUserWithEmailAndPassword(this.auth,email,password)
  }
  login(email: string, password: string) {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

  logout() {
    return signOut(this.auth);
  }

}
