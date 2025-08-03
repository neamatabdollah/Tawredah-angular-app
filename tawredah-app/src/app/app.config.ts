import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { providePrimeNG } from 'primeng/config';
import { definePreset } from '@primeuix/themes';
import Material from '@primeuix/themes/material';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), provideFirebaseApp(() => initializeApp({ projectId: "iti-grad-backend", appId: "1:1083139350432:web:b6d9b45bb5ea5819b24ec5", storageBucket: "iti-grad-backend.firebasestorage.app", apiKey: "AIzaSyDSV5bns1QhKj2PAVSCEU5eHs2cdkvQ5NM", authDomain: "iti-grad-backend.firebaseapp.com", messagingSenderId: "1083139350432" })), provideAuth(() => getAuth()), provideFirestore(() => getFirestore()),
    providePrimeNG({
      theme: {
        preset: definePreset(Material, {
          semantic: {
            colorScheme: {
              light: {
                surface: {
                  50: '{blue.50}',
                  100: '{blue.100}',
                  200: '{blue.200}',
                  300: '{blue.300}',
                  400: '{blue.400}',
                  500: '{blue.500}',
                  600: '{blue.600}',
                  700: '{blue.700}',
                  800: '{blue.800}',
                  900: '{blue.900}',
                  950: '{blue.950}',
                  color: '{blue.100}',
                  inverseColor: '#ffffff',
                  hoverColor: '{blue.100}',
                  activeColor: '{blue.950}',
                },
                primary: {
                  50: '{blue.50}',
                  100: '{blue.100}',
                  200: '{blue.200}',
                  300: '{blue.300}',
                  400: '{blue.400}',
                  500: '{blue.500}',
                  600: '{blue.600}',
                  700: '{blue.700}',
                  800: '{blue.800}',
                  900: '{blue.900}',
                  950: '{blue.950}',
                  color: '#000',
                  inverseColor: '{blue.900}',
                  hoverColor: '#fff405',
                  activeColor: '{blue.100}',
                },
              }
            },
          },
        }), options: {
          darkModeSelector: '.my-add-dark'
        },
      }
    })
  ]
};
