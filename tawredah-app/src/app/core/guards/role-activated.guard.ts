import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { LoginStore } from '../store/login.store';
import { MessageService } from 'primeng/api';

export const roleActivatedGuard: CanActivateFn = (route, state) => {
  const loginStore = inject(LoginStore);
  const token = localStorage.getItem("token");
  const messageService = inject(MessageService);
  console.log(loginStore.isLogin());

  if (token === "true") {
    loginStore.setLogIn()

    console.log("Logged");
    return true;
  } else {
    messageService.add({
      severity: 'warn',
      summary: 'Access Denied',
      detail: 'Please sign in to access this page.',
      life: 3000
    });
    loginStore.setLogOut()
    console.log("Not Logged");
    return false;
  }
};
