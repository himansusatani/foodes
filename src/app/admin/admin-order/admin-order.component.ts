import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { CallapiService } from 'src/app/services_api/callapi.service';

@Component({
  selector: 'app-admin-order',
  templateUrl: './admin-order.component.html',
  styleUrls: ['./admin-order.component.css']
})
export class AdminOrderComponent implements OnInit {

  UserorderData:any=[];
  constructor(private http:HttpClient,private service:CallapiService) {
    this.service.GetAllUserOrderDetails().subscribe(data => {
      this.UserorderData=data;
    })
   }

  ngOnInit(): void {
  }

}
