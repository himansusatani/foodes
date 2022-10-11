import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup ,FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { AdminLoginService } from 'src/app/services_api/admin-login.service';
import { LoginService } from '../../services_api/login.service';



@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
userdata :any=[];

loginForm = new FormGroup({
  username:new FormControl(''),
  password:new FormControl('')
})
  constructor(private FB: FormBuilder,private service:LoginService ,private http:HttpClient, private router:Router,private admin:AdminLoginService) {
      //logindata.login()
    }
    
    
    isLoading:boolean=false;
    ngOnInit(): void {

    this.loginForm = this.FB.group({
      username:new FormControl(''),
      password:new FormControl('')
    });
  }







   loginUser(){
    let obj=this.loginForm.getRawValue();
    this.isLoading=true;

    this.service.login(obj).subscribe(data => {
      if(data.isLoggedIn==true){
          // this.tostr.success("Login Successfully..!!!","Welcome");
          localStorage.setItem('token',"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c")
          this.loginForm.value.username==obj.username ? localStorage.setItem('username',obj.username) :localStorage.setItem('username',obj.username)
          localStorage.setItem("Id",data.Id);
          localStorage.setItem("objUser",JSON.stringify(data));
          localStorage.setItem("isLoggedIn","true");
          this.isLoading=false;
        alert (data.strMsg);
        this.router.navigate(['/home'])


      }
      else{
        // this.tostr.error("Login Error","Invalid Username & Password");
        this.isLoading=false;
        alert (data.strMsg);
      }
    },error=>{
      // this.tostr.error("Login Error","Invailid Username & Password");
      this.isLoading=false;
      alert (error.message);

    });
    
   }

   loginAdmin(){
    let obj=this.loginForm.getRawValue();
    this.isLoading=true;

    this.admin.login(obj).subscribe(data=>{
      if(data.isLoggedIn == true){
        localStorage.setItem('token',"")
        this.loginForm.value.username==obj.username ? localStorage.setItem('username',obj.username):localStorage.setItem('username',obj.username)
        localStorage.setItem("Id",data.Id);
        localStorage.setItem("objUser",JSON.stringify(data));
        localStorage.setItem("isLoggedIn","true");
        this.isLoading=false;
        alert(data.strMsg);
        this.router.navigate(['/admin-main'])
      }
      else{
        this.isLoading=false;
        alert(data.strMsg);
      }
    },error=>{
        this.isLoading=false;
        alert(error.message);
      
    });
   }
 
    get username(){
      return this.loginForm.get('username')
    } 
    get password(){
      return this.loginForm.get('password')
    }
    
}
