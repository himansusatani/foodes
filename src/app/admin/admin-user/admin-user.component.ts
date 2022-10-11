import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AdminLoginService } from 'src/app/services_api/admin-login.service';

@Component({
  selector: 'app-admin-user',
  templateUrl: './admin-user.component.html',
  styleUrls: ['./admin-user.component.css']
})
export class AdminUserComponent implements OnInit {
UserData:any=[];
  constructor(private http:HttpClient , private service:AdminLoginService) { 

    this.service.GetAllUserDetails().subscribe(data => {
          this.UserData=data;
          // console.log(data);
    })

  }

  ngOnInit(): void {

  }

}
