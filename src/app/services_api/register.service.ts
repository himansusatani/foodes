import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {

  baseUrl="https://localhost:7284/api/";
  constructor(private http:HttpClient) { }
  register(obj:any)
  {
    return this.http.post(this.baseUrl+"MasterUserLogin/Add User",obj);
  }
  
}
