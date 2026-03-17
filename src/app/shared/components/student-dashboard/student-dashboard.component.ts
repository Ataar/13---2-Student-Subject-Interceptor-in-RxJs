  import { Component, OnInit } from '@angular/core';
  import { StudentsService } from '../../services/students.service';
  import { Istd } from '../../models/student';

  @Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
  })
  export class StudentDashboardComponent implements OnInit {

  stdArr : Array<Istd> = []

  constructor(
  private _stdService : StudentsService
  ) { }


  ngOnInit(): void {
  this.getStudentObj()
  this.onStdAdd()
  this.onRemoveStd()
  this.getUpdateStd()
}






  getUpdateStd()
  {
  this._stdService.updateStdObj$.subscribe(data=>{
  let getIndex = this.stdArr.findIndex(data=>data.stdId===data.stdId)
  this.stdArr[getIndex] = data
  })
  }

  onRemoveStd()
  {
  this._stdService.removeStdObj$.subscribe(id=>{
  let getIndex = this.stdArr.findIndex(s=>s.stdId===id)
  this.stdArr.splice(getIndex , 1)
  })

  }


  onStdAdd()
  {
  this._stdService.newStdSubObj$
  .subscribe(data=>{
  this.stdArr.push(data)
  })
  }

  getStudentObj()
  {
  this._stdService.fetchAllStd().subscribe({
  next: res=>{
  console.log(res);
  this.stdArr = res

  },
  error:error=>{
  console.log(error);

  }
  })
  }

  }
