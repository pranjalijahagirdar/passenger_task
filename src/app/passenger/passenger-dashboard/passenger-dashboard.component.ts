import { Component, OnInit } from '@angular/core';
import { Ipassenger } from 'src/app/models/passenger';
import { PassengerService } from 'src/app/services/passenger.service';

@Component({
  selector: 'app-passenger-dashboard',
  templateUrl: './passenger-dashboard.component.html',
  styleUrls: ['./passenger-dashboard.component.scss']
})
export class PassengerDashboardComponent implements OnInit {

  passArr!: Ipassenger[];
  checkInCount!: number;

  constructor(
    private _passService: PassengerService
  ) { }

  ngOnInit(): void {
    this.getPassengers();
    this.getcheckInCount();
  }

  getPassengers(): void {
    this.passArr = this._passService.fetchPaasengers();
  }

  getcheckInCount(): void {
    this.checkInCount = this.passArr.filter(p => p.checkedIn).length;
  }

  getRemoveNotification(flag: boolean): void {
    if (flag) {
      this.getPassengers();
      this.getcheckInCount();
    }
  }

}

// import { Component, OnInit } from '@angular/core';
// import { Ipassenger } from 'src/app/models/passenger';
// import { PassengerService } from 'src/app/services/passenger.service';

// @Component({
//   selector: 'app-passenger-dashboard',
//   templateUrl: './passenger-dashboard.component.html',
//   styleUrls: ['./passenger-dashboard.component.scss']
// })
// export class PassengerDashboardComponent implements OnInit {

//   passArr !: Ipassenger[]
//   checkInCount !: number
//   constructor(
//     private _passService : PassengerService
//   ) { }

//   ngOnInit(): void {
//     this.getPassengers()
//     this.getcheckInCount()
//   }

// getPassengers(){
//  this.passArr = this._passService.fetchPaasengers()
// }

// getcheckInCount(){
//   this.checkInCount = this.passArr.filter(p=>p.checkedIn).length
// }

// getRemoveNotification(flag : boolean):void{
//   if(flag){
//     this.getPassengers();
//     this.getcheckInCount();
//   }
// }
// }
  

