// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { TreksComponent } from './pages/treks/treks.component';
import { AdventuresComponent } from './pages/adventures/adventures.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'treks', component: TreksComponent },
  { path: 'adventures', component: AdventuresComponent },
  { path: 'contact', component: ContactComponent },
];
