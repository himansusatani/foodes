import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FoodDetailsService {

  constructor(private http:HttpClient) { }
  getFooddata(){
    let apifood="https://localhost:7284/api/MasterUserLogin/GetBreakfast_nonveg";
    return this.http.get(apifood);
  }
}
