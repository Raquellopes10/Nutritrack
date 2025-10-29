import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { App} from './app/app'; 
import { provideRouter, Route } from '@angular/router';
import { routes } from './app/app.routes';
import { MatDialogModule } from '@angular/material/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { importProvidersFrom } from '@angular/core';

bootstrapApplication(App, {
  providers: [provideHttpClient(withFetch()),
    importProvidersFrom(BrowserAnimationsModule, MatDialogModule),
     provideRouter(routes)] 
}).catch(err => console.error(err));
