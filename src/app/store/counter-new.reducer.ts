import { createReducer, on } from '@ngrx/store';
import { increment, decrement } from './counter-new.action';

export const intialValue = 0;
export const counterReducers = createReducer(
  intialValue,
  on(increment, (state: number) => state + 1),
  on(decrement, (state: number) => state - 1)
);
export interface AppStore {
  count: number;
}
