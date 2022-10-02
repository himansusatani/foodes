import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TryService {

  constructor(private http:HttpClient) { }
  getfooddata(){
    let apiurl="https://localhost:7284/api/MasterUserLogin/GetBreakfast_nonveg";
    return this.http.get(apiurl);
  }
}
