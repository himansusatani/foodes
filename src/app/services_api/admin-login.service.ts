import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdminLoginService {
  baseUrl="https://localhost:7284/api/"
  constructor(private http:HttpClient) { }
  login(obj:any)
  {
    return this.http.post<any>(this.baseUrl+"MasterUserLogin/AdminLogin",obj);
  }
}
