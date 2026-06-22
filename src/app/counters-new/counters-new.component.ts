import { Component, OnInit } from '@angular/core';
import { AppStore } from '../store/counter-new.reducer';
import { Store, select } from '@ngrx/store';
import { increment, decrement } from '../store/counter-new.action';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-counters-new',
  templateUrl: './counters-new.component.html',
  styleUrls: ['./counters-new.component.css'],
})
export class CountersNewComponent implements OnInit {
  counterValue$: Observable<number> = new Observable<number>();
  constructor(private store: Store<AppStore>) {
    this.counterValue$ = this.store.pipe(select('count'));
  }

  ngOnInit() {}
  onIncrement() {
    this.store.dispatch(increment());
  }
  onDecrement() {
    this.store.dispatch(decrement());
  }
}
