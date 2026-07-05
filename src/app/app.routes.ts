import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './componets/dashboard/dashboard.component';
import { EmployessListComponent } from './componets/employess-list/employess-list.component';
import { AddEmployessComponent } from './componets/add-employess/add-employess.component';
import { EmployessDetailsComponent } from './componets/employess-details/employess-details.component';
import { EditEmployessComponent } from './componets/edit-employess/edit-employess.component';
import { NotFoundComponent } from './componets/not-found/not-found.component';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

export const routes: Routes = [

    { path: '', redirectTo: 'employess-list', pathMatch: 'full' },
    { path: 'employess-list', component: EmployessListComponent },
    { path: 'employess-details/:id', component:EmployessDetailsComponent},
    { path: 'add-employess', component:AddEmployessComponent},
    { path: 'edit-employess/:id', component:EditEmployessComponent},
    { path: '**', component:NotFoundComponent}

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
