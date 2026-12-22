import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { MaterialModule } from './material/material.module';
import { FormsModule } from '@angular/forms';
import { PassengerModule } from './passenger/passenger.module';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { GetConfirmComponent } from './get-confirm/get-confirm.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule({
  declarations: [
    AppComponent,
    GetConfirmComponent,
  ],
  imports: [
    BrowserModule,
    MaterialModule,
    FormsModule,
    PassengerModule,
    MatSnackBarModule,
    BrowserAnimationsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
