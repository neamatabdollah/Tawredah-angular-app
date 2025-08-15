import { effect, inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { UsersService } from '../services/user.service';
// import { UserStore } from './user.store';

const loggedAcc = {};
export const LoginStore = signalStore(
    { providedIn: 'root' },
    withState({
        loggedAccount: loggedAcc,
        isLogin: false
    }),

    withMethods((state) => {
        const userService = inject(UsersService)
        return {
            async getLoggedAccount(email: string) {
                userService.getUserByEmail(email).then(res => {
                    if (res) {
                        patchState(state, { loggedAccount: res });
                        return;
                    }
                })

            },

            setLogIn() {
                patchState(state, {
                    isLogin: true
                })
            },

            setLogOut() {
                patchState(state, {
                    isLogin: false
                })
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

