import { NgModule } from '@angular/core';

import {MatListModule} from '@angular/material/list';

import { MatIconModule } from '@angular/material/icon';

import { MatRippleModule } from '@angular/material/core';

import {MatSnackBarModule} from '@angular/material/snack-bar';

import {MatDialogModule} from '@angular/material/dialog';

import { MatButtonModule } from "@angular/material/button";

import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";


const MatArr = [
  MatListModule,MatIconModule,MatRippleModule,MatSnackBarModule,MatDialogModule,MatButtonModule,MatIconModule,MatProgressSpinnerModule
]

@NgModule({
  declarations: [],
  imports: [...MatArr],
  exports:[...MatArr]
})
export class MaterialModule { }
