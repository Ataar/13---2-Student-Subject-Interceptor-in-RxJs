  import { Component, inject, OnInit } from '@angular/core';
import { SpinnerService } from './shared/services/spinner.service';


  @Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
  })

  export default class AppComponent implements OnInit {

    isLoading:boolean = false
    private _spinner = inject(SpinnerService)


   ngOnInit(): void {
    this._spinner.SpinnerStatusObs$.subscribe(flag=>{
       this.isLoading = flag
    })
   }
   


//     columnDefs = [
//     { field: 'id', headerName: 'ID' },
//     { field: 'name', headerName: 'Name' },
//     { field: 'age', headerName: 'Age' },
//     { field: 'country', headerName: 'Country' }
//   ];

//   rowData = [
//     { id: 1, name: 'Rahul', age: 25, country: 'India' },
//     { id: 2, name: 'John', age: 30, country: 'USA' },
//     { id: 3, name: 'Sara', age: 27, country: 'UK' }
//   ];

//  defaultColDef = {
//   flex: 1
// };
  

}











