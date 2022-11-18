import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { CallapiService } from 'src/app/services_api/callapi.service';

@Component({
  selector: 'app-bank-pay',
  templateUrl: './bank-pay.component.html',
  styleUrls: ['./bank-pay.component.css']
})
export class BankPayComponent implements OnInit {

  constructor(private FB:FormBuilder, private router:Router,private service:CallapiService,private toastr:NgToastService) { }
  bankpay = new FormGroup({
    username:new FormControl(''),
    bank:new FormControl(''),
    account:new FormControl(''),
    ifsc:new FormControl(''),
    mobile:new FormControl(''),
    email:new FormControl(''),
    remarks:new FormControl('')
  })
  ngOnInit(): void {
    this.bankpay = this.FB.group({
      username:[],
      bank:[],
      account:[],
      ifsc:[],
      mobile:[],
      email:[],
      remarks:[]

    })
  }

  onsubmit()
  { 
    if(this.bankpay.valid){
      this.service.bank(this.bankpay.value).subscribe({next:(res => {
       this.toastr.success({detail:"Add Details Successfully...!!",duration:5000}) 
      })
      
    })
    ,(error: { message: any; })=>{
      // this.tostr.error("Login Error","Invailid Username & Password");
      this.toastr.error({detail:"Please Fill Up Again",summary:error.message,duration:5000})
    }
    console.log(this.bankpay.value);
    }
    else{
      this.toastr.error({detail:"We Cant Insert Your Data",duration:5000})
    }

  }
}
