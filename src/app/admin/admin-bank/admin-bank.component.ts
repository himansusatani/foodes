import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { CallapiService } from 'src/app/services_api/callapi.service';

@Component({
  selector: 'app-admin-bank',
  templateUrl: './admin-bank.component.html',
  styleUrls: ['./admin-bank.component.css']
})
export class AdminBankComponent implements OnInit {
  userdata : any=[];
  constructor(private http:HttpClient,private service:CallapiService) {
    this.service.getbank().subscribe(data => {
      this.userdata=data;
    })
   }

  ngOnInit(): void {
  }

}
