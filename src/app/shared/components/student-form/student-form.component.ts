  import { Component, OnInit } from '@angular/core';
  import { FormControl, FormGroup, Validators } from '@angular/forms';
  import { StudentsService } from '../../services/students.service';
  import { Istd } from '../../models/student';
import { SpinnerService } from '../../services/spinner.service';

  @Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
  })
  export class StudentFormComponent implements OnInit  {

  stdForm!:FormGroup
  isEdit:boolean = false
  editId!:string
  constructor(
  private _stdService : StudentsService,
  private _spinner : SpinnerService
  ){}

  ngOnInit(): void {

  this.createStdForm()
  this.patchStdData()
  }


  createStdForm()
  {
  this.stdForm = new FormGroup({
  fname:new FormControl(null , [Validators.required]),
  lname:new FormControl(null , [Validators.required]),
  email:new FormControl(null , [Validators.required, Validators.email]),
  contact:new FormControl(null , [Validators.required])

  })
  }



  onSubmit(){
  if(this.stdForm.valid)
  {
  let stdObj:Istd = this.stdForm.value;
  this._stdService.createStd(stdObj).subscribe({
  next:res=>{
    // this._spinner.setSpinnerStatus(false)
  this._stdService.setNewStd({...stdObj , stdId:res.name})
  },
  error:err=>{
    // this._spinner.setSpinnerStatus(false)
  console.log(err);
  }
  })
  }
  this.stdForm.reset()
  }

  patchStdData()
  {
  this._stdService.editStdObj$.subscribe(data=>{
  if(data)
  {
  this.isEdit = true;
  this.editId  = data.stdId
  this.stdForm.patchValue(data)

  }
  })
  }

  onUpdate()
  {
  if(this.stdForm.valid)
  {
  let Updated_Obj: Istd = {...this.stdForm.value , stdId:this.editId};
  console.log(Updated_Obj);
  this._stdService.updateStd(Updated_Obj).subscribe({
  next:data=>{
  console.log(data);
  this.stdForm.reset()
  this.isEdit = false
  this._stdService.setUpdateStd(data)
  },
  error:err=>{
  console.log(err);

  }
  })

  }
  }

  }
