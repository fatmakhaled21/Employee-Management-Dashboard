import { RouterModule, Routes } from '@angular/router';

import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { EmployessListComponent } from './Core/employess-list/employess-list.component';
import { EmployessDetailsComponent } from './Core/employess-details/employess-details.component';
import { AddEmployessComponent } from './Core/add-employess/add-employess.component';
import { EditEmployessComponent } from './Core/edit-employess/edit-employess.component';
import { NotFoundComponent } from './Auth/not-found/not-found.component';
import { LoginComponent } from './Auth/login/login.component';
import { authGuard } from './Guards/auth.guard';


export const routes: Routes = [
 { path: '', redirectTo: 'auth/login', pathMatch: 'full' },

  { path: 'auth/login', component: LoginComponent },
  {
    path: '',
    canActivate: [authGuard],
    children: [
    { path: 'employess-list', component: EmployessListComponent },
    { path: 'employess-details/:id', component:EmployessDetailsComponent},
    { path: 'add-employess', component:AddEmployessComponent},
    { path: 'edit-employess/:id', component:EditEmployessComponent},
    ]
  },

    { path: '**', component:NotFoundComponent},

];

@NgModule({
  imports: [
    RouterModule.forRoot(routes),
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
