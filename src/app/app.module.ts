import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { StoreModule } from '@ngrx/store';
import { counterReducer } from './counter.reducer';
import { counterReducers } from './store/counter-new.reducer';
import { MyCounterComponent } from './my-counter/my-counter.component';
import { CountersNewComponent } from './counters-new/counters-new.component';
import { AppComponent } from './app.component';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [AppComponent, MyCounterComponent, CountersNewComponent],
  imports: [
    BrowserModule,
    CommonModule,
    StoreModule.forRoot({ count: counterReducers }),
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}

/*
Use of this source code is governed by an MIT-style license that
can be found in the LICENSE file at https://github.com/ngrx/platform
*/
