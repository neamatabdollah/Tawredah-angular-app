import { effect, inject } from '@angular/core';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { IProduct } from '../models/product';
import { ProductsService } from '../services/products.service';

const initialProducts: IProduct[] | null = null;
export const ProductsStore = signalStore(
    { providedIn: 'root' },
    withState<{
        products: IProduct[] | null,
    }>({
        products: initialProducts
    }),

    withMethods((state) => {
        return {
        }
    }),


    withHooks({
        onInit(state) {
            const productsService = inject(ProductsService)
            effect(() => {
                productsService.list().then(res => {
                    patchState(state, { products: res.items })
                })
            })
        },

        onDestroy(state) {

        }
    })
);

