import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { CallapiService } from 'src/app/services_api/callapi.service';

@Component({
  selector: 'app-admin-user',
  templateUrl: './admin-user.component.html',
  styleUrls: ['./admin-user.component.css']
})
export class AdminUserComponent implements OnInit {
UserData:any=[];
  constructor(private http:HttpClient , private service:CallapiService) { 

    this.service.GetAllUserDetails().subscribe(data => {
          this.UserData=data;
          // console.log(data);
    })

  }

  ngOnInit(): void {

  }

}
