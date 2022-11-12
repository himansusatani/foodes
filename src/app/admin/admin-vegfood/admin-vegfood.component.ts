import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { CallapiService } from 'src/app/services_api/callapi.service';

@Component({
  selector: 'app-admin-vegfood',
  templateUrl: './admin-vegfood.component.html',
  styleUrls: ['./admin-vegfood.component.css']
})
export class AdminVegfoodComponent implements OnInit {

  constructor(private FB: FormBuilder ,private http:HttpClient, private router:Router,private service:CallapiService,private toastr:NgToastService) {}
  
  
  veg = new FormGroup({
    name:new FormControl(''),
    details:new FormControl(''),
    price:new FormControl(''),
    img:new FormControl(''),
    // password:new FormControl('')
  });


  ngOnInit(): void {
    this.veg = this.FB.group({
    name:['',Validators.required],
    details:['',Validators.required],
    price:['',Validators.required],
    img:['']
    // password:['',Validators.required]
    });
  }
  
  imageurl="../../../assets/images/logo.png";
  fileToUpload: File = null;
  submit()
  { 
    if(this.veg.valid){
      this.service.vegstock(this.veg.value).subscribe({next:(res => {
       this.toastr.success({detail:"Add Details Successfully...!!",duration:5000}) 
      })
    })
    ,(error: { message: any; })=>{
      // this.tostr.error("Login Error","Invailid Username & Password");
      this.toastr.error({detail:"Please Fill Up Again",summary:error.message,duration:5000})
    }
    console.log(this.veg.value);
    }
    else{
      this.toastr.error({detail:"We Cant Insert Your Data",duration:5000})
    }

  }
  handleFileInput(file:FileList){
    this.fileToUpload=file.item(0);
    //show image preview here
    var render = new FileReader();
    render.onload = (event:any) => {
      this.imageurl = event.target.result;
    }
    render.readAsDataURL(this.fileToUpload);
  }

}
