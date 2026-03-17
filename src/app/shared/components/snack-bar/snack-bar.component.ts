import { Component, Inject, OnInit, ViewEncapsulation } from '@angular/core';
import { MAT_SNACK_BAR_DATA } from '@angular/material/snack-bar';
import { SnackBarData } from '../../models/snackBar';

@Component({
  selector: 'app-snack-bar',
  templateUrl: './snack-bar.component.html',
  styleUrls: ['./snack-bar.component.scss'],
  
//  By default, in Angular:Each component's CSS is limited to that
//  component only.  This is called View Encapsulation.
 encapsulation: ViewEncapsulation.None

//  ViewEncapsulation.None :-
// In Angular, you say:
// Make this component’s CSS global.

})


export class SnackBarComponent {

  constructor(
  @Inject(MAT_SNACK_BAR_DATA) public data: SnackBarData
  ) {}

  }




// ::ng-deep Pushes the CSS outside the component boundary.

// ViewEncapsulation.None makes the component's CSS global.

