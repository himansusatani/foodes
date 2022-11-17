import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { VegService } from 'src/app/services/veg.service';
import { CallapiService } from 'src/app/services_api/callapi.service';

@Component({
  selector: 'app-veg',
  templateUrl: './veg.component.html',
  styleUrls: ['./veg.component.css']
})
export class VegComponent implements OnInit {
  @ViewChild('item_id') myDiv: ElementRef;
fooddata:any;
ids:any;
  constructor(private veg:VegService,private service:CallapiService,private http:HttpClient) {  
     this.service.GetVegFood().subscribe(data => {
    this.fooddata=data;
    console.log(this.fooddata);
  })}
  currentRating= 4;
  ngOnInit(): void {
    // this.fooddata=this.veg.fooddeatails
  
  }

  addTobag(id:any){
    // alert(id);
    
    // this.http.get('https://localhost:7284/api/MasterUserLogin/SearchUser/'+id).subscribe();
    localStorage.setItem("foodid",id);
  }
}
