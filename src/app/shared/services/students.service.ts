import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Istd } from '../models/student';
import { SpinnerService } from './spinner.service';

@Injectable({
providedIn: 'root'
})
export class StudentsService {
Base_Url : string = environment.api_url;
Student_Url : string = `${this.Base_Url}/students.json`

private newStdSub$ : Subject<Istd> = new Subject<Istd>()
newStdSubObj$:Observable<Istd> = this.newStdSub$.asObservable()

private removeStdSub$ : Subject<string> = new Subject<string>()
removeStdObj$ : Observable<string> = this.removeStdSub$.asObservable()


private editStdSub$ : Subject<Istd> = new Subject<Istd>()
editStdObj$ : Observable<Istd> = this.editStdSub$.asObservable()


private updatedStdSub$ : Subject<Istd> = new Subject<Istd>()
updateStdObj$ : Observable<Istd> = this.updatedStdSub$.asObservable()


constructor(private _http : HttpClient,
    private _spinner :SpinnerService
) {}


setUpdateStd(std:Istd)
{
    this.updatedStdSub$.next(std)
}


setEditStd(std:Istd)
{
    this.editStdSub$.next(std)
}


setRemoveStd(id:string)
{
    this.removeStdSub$.next(id) // as a observer
}

setNewStd(newStd:Istd)
{
    this.newStdSub$.next(newStd)  // as a observer
}

fetchAllStd() :Observable<any>
{
return this._http.get(this.Student_Url)
.pipe(
map((obj:any)=>{
let stdArr = []
for (const key in obj) {

stdArr.push({...obj[key], stdId:key})
}
return stdArr
})
)
}

createStd(std:Istd):Observable<any>
{
    // spinner start
    // this._spinner.setSpinnerStatus(true)
return this._http.post(this.Student_Url, std , {
    headers:{
        "auth" :'JWT Token From LS'
    }
})
}

removeStd(id:string):Observable<any>
{
  let Remove_Url:string = `${this.Base_Url}/students/${id}.json`;
  return this._http.delete<any>(Remove_Url)

}

updateStd(updatedStd:Istd):Observable<Istd>
{
   let Updated_Url = `${this.Base_Url}/students/${updatedStd.stdId}.json`
   return this._http.patch<Istd>(Updated_Url , updatedStd)
}

}































// Notes

//   fetchAllStd():-  This is a method/function name. Its job is to fetch student data from the server.
// : To define the return type. 
//  Observable is RxJS's data stream. 
// <any> type is unknown (any data can be returned).

// In short :- This function will return an Observable containing the student data.



// return : - Return function is returning value. 
// this: - Reference to this current class.
//_http :-  _http is the object of HttpClient.


// get() :- Sends an HTTP Get request.

// pipe() :- To process Observable data

// map() :- used to Transforming/modifying data

// for in : - used to iterate over the properties of an object.

