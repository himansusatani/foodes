import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup ,FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ToastrService } from 'ngx-toastr';
import { CallapiService } from 'src/app/services_api/callapi.service';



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
  constructor(private FB: FormBuilder,private http:HttpClient, private router:Router,private service:CallapiService,public toastr:NgToastService) {
      //logindata.login()
    }
    
    
    isLoading:boolean=false;
    ngOnInit(): void {

    this.loginForm = this.FB.group({
      username:new FormControl('',[Validators.required]),
      password:new FormControl('',[Validators.required])
    });
  }

   loginUser(){
    let obj=this.loginForm.getRawValue();
    this.isLoading=true;

    this.service.login(obj).subscribe(data => {
      if(data.isLoggedIn==true){
        localStorage.setItem('token',"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c")
        this.loginForm.value.username==obj.username ? localStorage.setItem('username',obj.username) :localStorage.setItem('username',obj.username)
        localStorage.setItem("Id",data.Id);
        localStorage.setItem("objUser",JSON.stringify(data));
        localStorage.setItem("isLoggedIn","true");
        this.isLoading=false;
        // alert (data.strMsg);
        this.toastr.success({detail:"LoggedIn Successfullyy....!!",summary:data.strMsg,duration:5000})
        this.router.navigate(['/home'])


      }
      else{
        this.isLoading=false;
        this.toastr.error({detail:"Login Error",summary:data.strMsg,duration:5000})
        // alert (data.strMsg);
      }
    },error=>{
      this.isLoading=false;
      this.toastr.error({detail:"Login Error",summary:error.message})
      // alert (error.message);

    });
    
   }
 
    get username(){
      return this.loginForm.get('username')
    } 
    get password(){
      return this.loginForm.get('password')
    }
    
}
