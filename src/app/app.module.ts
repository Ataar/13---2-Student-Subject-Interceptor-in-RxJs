import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; // ✅ MISSING
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import AppComponent from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { RouterModule } from '@angular/router';
import { HomeComponent } from './shared/components/home/home.component';
import { AboutComponent } from './shared/components/about/about.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { GetConfirmComponent } from './shared/components/get-confirm/get-confirm.component';
import { StudentDashboardComponent } from './shared/components/student-dashboard/student-dashboard.component';
import { StudentFormComponent } from './shared/components/student-form/student-form.component';
import { StudentListComponent } from './shared/components/student-list/student-list.component';
import { AgGridModule } from 'ag-grid-angular';
import { SnackBarComponent } from './shared/components/snack-bar/snack-bar.component';
import { CommonModule } from '@angular/common';
import { MaterialModule } from './material/material.module';
import { AuthInterceptor } from './shared/interceptors/auth.interceptor';

@NgModule({
  declarations: [	
    AppComponent,
    SnackBarComponent,
    HomeComponent,
    AboutComponent,
    NavbarComponent,
    GetConfirmComponent,
    StudentDashboardComponent,
    StudentFormComponent,
    StudentListComponent,

   ],
  imports: [
    CommonModule,
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    AppRoutingModule,
    RouterModule,
    AgGridModule,
    MaterialModule,
    ReactiveFormsModule
    
],
  providers: [
    {
      provide:HTTP_INTERCEPTORS,
      useClass:AuthInterceptor,
      multi:true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
