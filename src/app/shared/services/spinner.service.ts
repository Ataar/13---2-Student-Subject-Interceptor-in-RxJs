import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {

private SpinnerStatus$ : BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false)
SpinnerStatusObs$ : Observable<boolean> = this.SpinnerStatus$.asObservable()

  constructor() { }

   setSpinnerStatus(flag:boolean)
   {
      this.SpinnerStatus$.next(flag)
   }
}
