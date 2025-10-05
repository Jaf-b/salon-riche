import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {getApp, initializeApp, provideFirebaseApp} from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { initializeFirestore, provideFirestore,
  persistentLocalCache,
  persistentMultipleTabManager
  } from '@angular/fire/firestore';
import {AuthenticationStore} from './views/private/store/authentication-store';

export const appConfig: ApplicationConfig = {
  providers: [
    AuthenticationStore,
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), provideFirebaseApp(() => initializeApp({ projectId: "salonriche-3e564", appId: "1:169697657529:web:b5a34c9caef1c412669168", storageBucket: "salonriche-3e564.firebasestorage.app", apiKey: "AIzaSyBF0lZQFGc-5tekG_hWdOAEShZDcCv7quY", authDomain: "salonriche-3e564.firebaseapp.com", messagingSenderId: "169697657529" })),
    provideAuth(() => getAuth()),
    provideFirestore(() =>
      initializeFirestore(getApp(), {
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager(),
        }),
      })
    ),
  ]
};
