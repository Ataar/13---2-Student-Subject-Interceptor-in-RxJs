import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './shared/components/home/home.component';
import { AboutComponent } from './shared/components/about/about.component';


const routes: Routes = [
  
  {
    path: '',  // baseUrl
    component:HomeComponent

  },

  {
    path: 'home', // baseUrl.home
    component:HomeComponent
  },

  {
    path:'about', // baseUrl.about
    component:AboutComponent
  },



];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
