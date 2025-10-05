import { CanMatchFn } from '@angular/router';
import {inject} from '@angular/core';
import {AuthenticationStore} from '../../views/private/store/authentication-store';

export const authGuard: CanMatchFn = (route, segments) => {
  const store = inject(AuthenticationStore);
  const isAuthenticated = store.isAuthenticated();

  if(!isAuthenticated){
    return true
  }
  else{
    route.redirectTo = "/login";
    return false
  }

};
