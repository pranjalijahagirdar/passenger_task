import { Component, ElementRef, EventEmitter, inject, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Ipassenger } from 'src/app/models/passenger';
import { PassengerService } from 'src/app/services/passenger.service';
import { GetConfirmComponent } from 'src/app/get-confirm/get-confirm.component';
import { MatDialogConfig, MatDialog} from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-passenger-card',
  templateUrl: './passenger-card.component.html',
  styleUrls: ['./passenger-card.component.scss']
})
export class PassengerCardComponent implements OnInit {
@Input() passObj !: Ipassenger;
isInEditMode : boolean = false
@ViewChild('fullname') fullname !: ElementRef;
@Output() emitRemoveFlag : EventEmitter<boolean> = new EventEmitter<boolean>();
private _passService = inject(PassengerService);
private _matDialog = inject(MatDialog);
private _snackBar =  inject(MatSnackBar);

  constructor() { }

  ngOnInit(): void {
  }

  onUpdate(){
    let updatedObj : Ipassenger={
      ...this.passObj,
      fullname : this.fullname.nativeElement.value
    }
    this._passService.updatePassenger(updatedObj);
    this.passObj = updatedObj;
    this.isInEditMode = false;
    this._snackBar.open('Passenger updated successfully!', 'Close', {
      duration:3000,
      horizontalPosition:'left',
      verticalPosition:'top'
     
    });
    
  }

  onRemove(){
    let matConfig = new MatDialogConfig();
    matConfig.data = `Are you sure, you want to remove the passenger with id ${this.passObj.id}?`;
    matConfig.disableClose = true;
    matConfig.width = '400px'
    let MatDialogRef = this._matDialog.open(GetConfirmComponent, matConfig);
    MatDialogRef.afterClosed()
    .subscribe(res=>{
      if(res){
        this._passService.removePassenger(this.passObj.id);
        this._snackBar.open('Passenger removed successfully!', 'Close', {
          duration: 3000,
          horizontalPosition: 'left',
          verticalPosition:'top'
        })
        this.emitRemoveFlag.emit(true);
      }
    });
  }
}
