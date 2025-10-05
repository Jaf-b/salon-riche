// crimport {patchState, signalStore, withComputed, withHooks, withMethods, withState} from '@ngrx/signals';
import {inject} from '@angular/core';
import {rxMethod} from '@ngrx/signals/rxjs-interop';
import {pipe, switchMap, tap} from 'rxjs';
import {ServiceGateway} from '../../../core/services/service-gateway';
import {patchState, signalStore, withComputed, withHooks, withMethods, withState} from '@ngrx/signals';
import {ServicesModel} from '../../../core/models/services-model';



type ServicesState = {
  services: ServicesModel[];
}

export const ServicesStore = signalStore(
  withState<ServicesState>({services: []}),
  withComputed(store => ({})),
  withMethods((store, serviceGateway = inject(ServiceGateway)) => ({
    getServices: rxMethod<void>(
      pipe(
        switchMap(() => serviceGateway.getServices()),
        tap(services => {
          let serviceList: ServicesModel[] = [];
          services.docs.forEach((doc: any) => serviceList.push(doc.data() as ServicesModel));
          patchState(store, {services: serviceList});
        })
      )
    ),
    async addService(service: ServicesModel) {
      const id = serviceGateway.createID();
      service.id = id;
      patchState(store, {services: [...store.services(), { ...service, id }]});
      const addRef = await serviceGateway.addService(service);
    },
    async updateService(service: ServicesModel) {
      patchState(store, {
        services: store.services().map(s => (s.id === service.id ? service : s)),
      });
      await serviceGateway.updateService(service);
    },
    async deleteService(id: string) {
      patchState(store, {
        services: store.services().filter(s => s.id !== id),
      });
      await serviceGateway.deleteService(id);
    },
  })),
  withHooks((store) => ({
    onInit() {
      store.getServices();
    }
  })),
);
