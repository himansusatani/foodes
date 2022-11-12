import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { NonvegService } from 'src/app/services/nonveg.service';

import { OrderDetailsService } from 'src/app/services/order-details.service';
import { VegService } from 'src/app/services/veg.service';
import { CallapiService } from 'src/app/services_api/callapi.service';
@Component({
  selector: 'app-menupage',
  templateUrl: './menupage.component.html',
  styleUrls: ['./menupage.component.css']
})
export class MenupageComponent implements OnInit {
  currentRating=2;

  order = new FormGroup({
    username:new FormControl(''),
    fullname:new FormControl(''),
    email:new FormControl(''),
    mobile:new FormControl(''),
    typeoffood:new FormControl(''),
    address:new FormControl('')
  });

  constructor(private FB: FormBuilder,private param:ActivatedRoute, private service1:OrderDetailsService ,private http:HttpClient, private router:Router,private service:CallapiService,private toastr:NgToastService) { }
  getMenuId:any;
  menuData:any;
  isDone:boolean=false;
  ngOnInit(): void {

    this.order = this.FB.group({
      username:['',Validators.required],
      fullname:['',Validators.required],
      email:['',Validators.required],
      mobile:['',Validators.required],
      typeoffood:['',Validators.required],
      address:['',Validators.required]
      });

    //default food
    this.getMenuId=this.param.snapshot.paramMap.get('id');
    console.log(this.getMenuId,'getmenu');
    if(this.getMenuId)
    {
      this.menuData = this.service1.fooddeatails.filter((value)=>{
        return value.id == this.getMenuId;
      });
      console.log(this.menuData,'menuData>>');
    }
    }

    onsubmit()
    {
      if(this.order.valid ,this.isDone=true){
        this.service.userorder(this.order.value).subscribe({next:(res => {
          this.toastr.success({detail:"Add Order Successfully...!!",duration:5000})
        })
      })
      ,(error:{message:any;})=>{
        this.toastr.error({detail:"please fill up again",summary:error.message,duration:5000})
      }
      console.log(this.order.value);
      }
      else{
        this.toastr.error({detail:"we cant save your order",duration:5000})
      }
    }

    get username()
    {
      return this.order.get('username');
    }
    get fullname()
    {
      return this.order.get('fullname');
    }
    get email()
    {
      return this.order.get('email');
    }
    get mobile()
    {
      return this.order.get('mobile');
    }
    get typeoffood()
    {
      return this.order.get('typeoffood');
    }
    get address()
    {
      return this.order.get('address');
    }
  }

