import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { CallapiService } from 'src/app/services_api/callapi.service';

@Component({
  selector: 'app-admin-contact',
  templateUrl: './admin-contact.component.html',
  styleUrls: ['./admin-contact.component.css']
})
export class AdminContactComponent implements OnInit {

  UsercontactData:any=[];
  constructor(private http:HttpClient , private service:CallapiService) { 

    this.service.GetAllUsercontactusDetails().subscribe(data => {
          this.UsercontactData=data;
          // console.log(data);
    })

  }
  ngOnInit(): void {
  }

}
