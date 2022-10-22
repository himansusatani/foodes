import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { CallapiService } from 'src/app/services_api/callapi.service';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.css']
})
export class AdminLoginComponent implements OnInit {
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
        username:new FormControl(''),
        password:new FormControl('')
      });
    }

    loginAdmin(){
      let obj=this.loginForm.getRawValue();
      this.isLoading=true;
  
      this.service.loginAdmin(obj).subscribe(data=>{
        if(data.isLoggedIn == true){
          localStorage.setItem('token',"")
          this.loginForm.value.username==obj.username ? localStorage.setItem('username',obj.username):localStorage.setItem('username',obj.username)
          localStorage.setItem("Id",data.Id);
          localStorage.setItem("objUser",JSON.stringify(data));
          localStorage.setItem("isLoggedIn","true");
          this.isLoading=false;
          // alert(data.strMsg);
          this.toastr.success({detail:"LoggedIn Successfully....!!",summary:data.strMsg,duration:5000})
          this.router.navigate(['/admin-main'])
        }
        else{
          this.isLoading=false;
          this.toastr.error({detail:"Login Error",summary:data.strMsg,duration:5000})
          // alert(data.strMsg);
        }
      },error=>{
          this.isLoading=false;
          // alert(error.message);
          this.toastr.error({detail:"Login Error",summary:error.message,duration:5000})
        
      });
     }
   
      get username(){
        return this.loginForm.get('username')
      } 
      get password(){
        return this.loginForm.get('password')
      }
}
