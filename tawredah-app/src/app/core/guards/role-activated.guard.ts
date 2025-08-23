import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginStore } from '../store/login.store';

export const roleActivatedGuard: CanActivateFn = (route, state) => {
  const loginStore = inject(LoginStore);
  const token = localStorage.getItem("token");
  const router = inject(Router);

  if (token === "true") {
    loginStore.setLogIn();
    console.log("Logged");
    console.log(loginStore.loggedAccount());
    
    return true;
  } else {
    loginStore.setLogOut();
    console.log("Not Logged");
    return router.createUrlTree(["/not-authorized"]);
  }
};
