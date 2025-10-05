import {patchState, signalStore, withComputed, withHooks, withMethods, withState} from '@ngrx/signals';
import {rxMethod} from '@ngrx/signals/rxjs-interop';
import {map, Observable, pipe, switchMap, tap} from 'rxjs';
import {computed, inject} from '@angular/core';
import {Authentication} from '../../../core/services/authentication.service';
import {UserModel} from '../../../core/models/user-model';
import {UserGateway} from '../../../core/services/User-gateway';

type AuthenticationState = {
  currentUser: UserModel | null;
}

export const AuthenticationStore = signalStore(
  withState<AuthenticationState>({currentUser:null}),
  withComputed((store) => ({
    isAuthenticated : computed(()=> !!store.currentUser() ),
    isAdmin : computed(()=> store.currentUser()?.type === "Admin" ),
    isSuperAdmin : computed(()=> store.currentUser()?.type === "SuperAdmin" ),
    isUser : computed(()=> store.currentUser()?.type === "User" ),
  })),
  withMethods((store, auth = inject(Authentication),userGateWay = inject(UserGateway))=>({
    CurrentUserDocs:rxMethod<void>(
      pipe(
        switchMap(()=> auth.CurrentUser.pipe(
          switchMap(user => userGateWay.GetCurrentUser(user!.uid))
        )),
        tap(user => {
          if(user){
            patchState(store,{currentUser:user as UserModel})
          }
        })
      )
    ),
    login(email: string, password: string) {
      auth.login(email, password).then(
        e => {
          console.log(e)
        }
      );
      const ref = store.currentUser();
      console.log(ref)

    }
  })),
  withHooks((store)=>({
    onInit(){
      store.CurrentUserDocs();
      store.isAuthenticated();
      console.log( store.isAuthenticated())
    }
  }))
)
