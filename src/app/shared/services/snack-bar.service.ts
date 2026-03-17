import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '../components/snack-bar/snack-bar.component';

@Injectable({
  providedIn: 'root'
})
export class SnackBarService {

  constructor(private _snackBar: MatSnackBar) {}
  
  success(message: string) {
  // this.open(message, 'check_circle', 'success');
  this.open(message, 'task_alt', 'success');
    
  }

  error(message: string) {
    this.open(message, 'error', 'error');
  }


  delete(message: string) {
    this.open(message, 'delete', 'warning');
  }

private open(message: string,  icon: string, type: 'success' | 'error' | 'warning') {
  this._snackBar.openFromComponent(SnackBarComponent, {
    data: { message, icon, type },
    duration: 3000,
    horizontalPosition: 'right',
    verticalPosition: 'top',
    // panelClass: [`snackbar-${type}`]
    panelClass: [`custom-snackbar-container`]
  });
}

}
