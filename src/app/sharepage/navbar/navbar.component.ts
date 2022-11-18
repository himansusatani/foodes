import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  constructor(private route:Router,public toastr:NgToastService) { }

  isLoggedIn=true;
  logout(){
    localStorage.removeItem('userData');
    localStorage.removeItem('username');
    localStorage.removeItem('token');
    localStorage.removeItem('objUser');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('Id');
   
    // alert ("LogOut SuccessFully ............!");
    this.toastr.success({detail:"LogOut Successfullyy....!!",duration:10000})
    this.route.navigate(['/login']);
  }

  
  ngOnInit(): void {
    // let dt = localStorage.removeItem('username');
    //   if(dt=null)
    //   {
    //     this.isLoggedIn=false;
    //   }
  }

}
