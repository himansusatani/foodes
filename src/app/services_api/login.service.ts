import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  baseUrl="https://localhost:7284/api/";
  constructor(private http:HttpClient) { }
  login(obj:any)
  {
    return this.http.post<any>(this.baseUrl+"MasterUserLogin/checkuser",obj);
  }
}
