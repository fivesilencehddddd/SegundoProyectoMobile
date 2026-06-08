import { Routes } from '@angular/router';
import { SearchListComponent } from './components/search-list/search-list.component';
import { DetailComponent } from './components/detail/detail.component';

export const routes: Routes = [
    { path: '', redirectTo: '/search', pathMatch: 'full' },
    { path: 'search', component: SearchListComponent },
    { path: 'detail/:id', component: DetailComponent }
];