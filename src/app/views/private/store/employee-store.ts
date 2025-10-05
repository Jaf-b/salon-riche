
import {patchState, signalStore, withComputed, withHooks, withMethods, withState} from '@ngrx/signals';
import {inject} from '@angular/core';
import {rxMethod} from '@ngrx/signals/rxjs-interop';
import {exhaustMap, pipe, switchMap, tap} from 'rxjs';
import {UserGateway} from '../../../core/services/User-gateway';
import {UserModel} from '../../../core/models/user-model';
import {Authentication} from '../../../core/services/authentication.service';


type employeeListState ={
  employees: UserModel[]
}

export const EmployeeListStore = signalStore(
  withState<employeeListState>({employees : []}),
  withComputed(store => ({
  })),
  withMethods((store, employeeGateway = inject(UserGateway),auth = inject(Authentication))=>({
    getEmployee : rxMethod<void>(
      pipe(
        switchMap(()=>employeeGateway.GetUser()),
        tap(employee =>{
          let employeeList:UserModel[] = []
          employee.docs.forEach((doc: any) => employeeList.push(doc.data() as UserModel));
          console.log(employeeList);
          patchState(store,{employees:employeeList})
        })
      )
    ),
    async AddEmployee (employee:UserModel){
      const userRef =  await auth.AddNewUSer(employee.email,employee.password);
      if(userRef.user){
        employee.id = userRef.user.uid;
        employeeGateway.CreateAndUpdate(employee);
        patchState(store,{employees:[...store.employees(),employee]})
      }
    }


  })),
  withHooks((store) => ({
    onInit(){
      store.getEmployee()
    }
  })),
)
