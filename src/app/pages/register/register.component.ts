import { HttpClient } from '@angular/common/http';

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RegisterService } from 'src/app/services_api/register.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  
  constructor(private FB: FormBuilder ,private http:HttpClient, private router:Router,private registerservice:RegisterService) {}
  
  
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
      this.registerservice.register(this.registerform.value).subscribe({next:(res => {
        alert("ddone");
      })
    })
    ,(error: { message: any; })=>{
      // this.tostr.error("Login Error","Invailid Username & Password");
      alert (error.message);
    }
    console.log(this.registerform.value);
    }
    else{
      alert('dont insert ');
    }

  }
    // let obj=this.registerform.getRawValue();
      
    // this.registerservice.register(obj).subscribe(data => {
    //   alert("done");
    //   this.router.navigate(['/login'])
    // })
  }
  
  
    
  

