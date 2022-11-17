import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { NonvegService } from 'src/app/services/nonveg.service';
import { CallapiService } from 'src/app/services_api/callapi.service';

@Component({
  selector: 'app-nonveg',
  templateUrl: './nonveg.component.html',
  styleUrls: ['./nonveg.component.css']
})
export class NonvegComponent implements OnInit {
  @ViewChild('item_id') myDiv: ElementRef;
  fooddata:any;
  ids:any;
    constructor(private service:CallapiService,private http:HttpClient) {  
       this.service.GetNonVegFood ().subscribe(data => {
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
