import { effect, inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { UsersService } from '../services/user.service';
import { IUser } from '../models/user';
// import { UserStore } from './user.store';

const loggedAcc: IUser | null = null;
export const LoginStore = signalStore(
    { providedIn: 'root' },
    withState<{
        loggedAccount: IUser | null,
        isLogin: boolean
    }>({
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
            setLoggedAccount(user:IUser){
                patchState(state,{loggedAccount:user})
            },

            setLogIn() {
                patchState(state, {
                    isLogin: true
                })
            },

            setLogOut() {
                patchState(state, {
                    isLogin: false,
                    loggedAccount:null,
                })
            }
        };
    }),

    withHooks({
        onInit() {
            effect(() => {

            })
        },

        onDestroy() { 
            console.log("Logged out from Store");
            
        }
    })
);

