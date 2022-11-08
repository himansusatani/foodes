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

  ngOnInit(): void {
  }

  logout(){
    localStorage.removeItem('userData');
    localStorage.removeItem('username');
    localStorage.removeItem('token');
    // alert ("LogOut SuccessFully ............!");
    this.toastr.success({detail:"LogOut Successfullyy....!!",duration:5000})
    this.route.navigate(['/login']);
  }

}
