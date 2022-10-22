import { HttpClient } from '@angular/common/http';

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { CallapiService } from 'src/app/services_api/callapi.service';


@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  
  constructor(private FB: FormBuilder ,private http:HttpClient, private router:Router,private service:CallapiService,private toastr:NgToastService) {}
  
  
  registerform = new FormGroup({
    email:new FormControl(''),
    username:new FormControl(''),
    contactno:new FormControl(''),
    password:new FormControl('')
  });


  ngOnInit(): void {
    this.registerform = this.FB.group({
    email:['',Validators.required],
    username:['',Validators.required],
    contactno:['',Validators.required],
    password:['',Validators.required]
    });
  }
  
  onsubmit()
  { 
    if(this.registerform.valid){
      this.service.register(this.registerform.value).subscribe({next:(res => {
       this.toastr.success({detail:"Add Details Successfully...!!",duration:5000}) 
      })
    })
    ,(error: { message: any; })=>{
      // this.tostr.error("Login Error","Invailid Username & Password");
      this.toastr.error({detail:"Please Fill Up Again",summary:error.message,duration:5000})
    }
    console.log(this.registerform.value);
    }
    else{
      this.toastr.error({detail:"We Cant Insert Your Data",duration:5000})
    }

  }
    // let obj=this.registerform.getRawValue();
      
    // this.registerservice.register(obj).subscribe(data => {
    //   alert("done");
    //   this.router.navigate(['/login'])
    // })
  }
  
  
    
  

