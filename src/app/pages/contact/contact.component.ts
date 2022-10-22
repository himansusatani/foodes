import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { CallapiService } from 'src/app/services_api/callapi.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {

  contact = new FormGroup({
    name:new FormControl('',[Validators.required]),
    email : new FormControl('',[Validators.required,Validators.email]),
    phone : new FormControl('',[Validators.required]),
    message : new FormControl('')
  });
 

  constructor(private FB: FormBuilder ,private http:HttpClient, private router:Router,private service:CallapiService,public toastr:NgToastService) {}
  submit(){
    if(this.contact.valid){
      this.service.contactus(this.contact.value).subscribe({next:(res => {
        // alert("done");
        this.toastr.success({detail:"Add Successfully...!",summary:"Your Data Add Successfully..",duration:5000})
      })
    })
    ,(error: { message: any; })=>{
      // this.tostr.error("Login Error","Invailid Username & Password");
      // alert (error.message);
      this.toastr.error({detail:"Not Add Successfully...!",summary:"Your Data Not Add Successfully..",duration:5000})
    }
    console.log(this.contact.value);
  }
  else{
    // alert ("not done");
    this.toastr.error({detail:"Not Add Successfully...!",summary:"Your Data Not Add Successfully..",duration:5000})
  }
  }


  ngOnInit(): void {
    this.contact = this.FB.group({
      name:[''],
      email:[''],
      phone:[''],
      message:['']
    });
  }

}
