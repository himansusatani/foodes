import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { NonvegService } from 'src/app/services/nonveg.service';
import { VegService } from 'src/app/services/veg.service';
import { CallapiService } from 'src/app/services_api/callapi.service';

@Component({
  selector: 'app-menupage2',
  templateUrl: './menupage2.component.html',
  styleUrls: ['./menupage2.component.css']
})
export class Menupage2Component implements OnInit {
  currentRating=2;
  order = new FormGroup({
    img:new FormControl(''),
    foodname:new FormControl(''),
    fooddetails:new FormControl(''),
    foodprice:new FormControl(''),
    username:new FormControl(''),
    fullname:new FormControl(''),
    email:new FormControl(''),
    mobile:new FormControl(''),
    typeoffood:new FormControl(''),
    address:new FormControl('')
  });

  constructor(private param:ActivatedRoute,private nonveg:NonvegService,private veg:VegService,private http:HttpClient, private router:Router,private service:CallapiService,private toastr:NgToastService,private FB: FormBuilder) { }
  getMenuId:any;
  menuData:any;
  ngOnInit(): void {
   
    this.order = this.FB.group({
      img:['',Validators.required],
      foodname:['',Validators.required],
      fooddetails:['',Validators.required],
      foodprice:['',Validators.required],
      username:['',Validators.required],
      fullname:['',Validators.required],
      email:['',Validators.required],
      mobile:['',Validators.required],
      typeoffood:['',Validators.required],
      address:['',Validators.required]
      });

    //veg food 
   

    //non veg food
    this.getMenuId=this.param.snapshot.paramMap.get('id');
    console.log(this.getMenuId,'getmenu');
    if(this.getMenuId)
    {
      this.menuData=this.nonveg.fooddeatails.filter((value)=>{
        return value.id == this.getMenuId;
      });
    }
    }

    onsubmit()
    {
      if(this.order.valid){
        this.service.userorder(this.order.value).subscribe({next:(res => {
          this.toastr.success({detail:"Add Order Successfully...!!",duration:5000})
        })
      })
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
