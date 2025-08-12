import { effect, inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { UserStore } from './user.store';

const loggedAcc = {};
export const LoginStore = signalStore(
    { providedIn: 'root' },
    withState({
        loggedAccount: loggedAcc,
    }),

    withMethods((state) => {
        const userStore = inject(UserStore)
        return {
            async getLoggedAccount(email: string) {
                const factories = userStore.factories();
                const users = userStore.users();

                if (factories?.length) {
                    const factory = factories.find(fac => fac.email === email);
                    if (factory) {
                        patchState(state, { loggedAccount: factory });
                        return;
                    }
                }

                if (users?.length) {
                    const user = users.find(u => u.email === email);
                    if (user) {
                        patchState(state, { loggedAccount: user });
                        return;
                    }
                }
            }
            
        };
    }),

    withHooks({
        onInit() {
            effect(() => {

            })
        },

        onDestroy() { }
    })
);

