import { Component, Input } from '@angular/core';
import { Istd } from '../../models/student';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { StudentsService } from '../../services/students.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss'],
})
export class StudentListComponent {
  @Input() stdInfo!: Istd[];
  constructor(
    private _matDialog :MatDialog,
    private _stdService : StudentsService
  ) {}
  
   onRemove(Istd:string)
   {
      console.log(Istd);
      let matConfig = new MatDialogConfig();
      matConfig.width = '400px';
      matConfig.data = 'Are You Sure You Want To Delete';
      this._matDialog.open(GetConfirmComponent,matConfig).afterClosed()
      .subscribe(res=>{
        console.log(res);
        if(res)
        {
          this._stdService.removeStd(Istd)
          .subscribe({
            next:res=>{
             console.log(res);
             this._stdService.setRemoveStd(Istd)  
            }
          })
        }

        
      })
   }


   onEdit(std:Istd)
   {
      this._stdService.setEditStd(std)
   }

}

