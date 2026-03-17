  import { Component, OnInit } from '@angular/core';
import { SnackBarService } from '../../services/snack-bar.service';

  @Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
  })
  export class AboutComponent implements OnInit {

    skillArr = ['HTML','CSS','JS']

  constructor(
    private snack: SnackBarService
  ) {}


  ngOnInit(): void {
    this.snack.delete('hi')
  }
 
  
}
