import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { VegService } from 'src/app/services/veg.service';

@Component({
  selector: 'app-menupage3',
  templateUrl: './menupage3.component.html',
  styleUrls: ['./menupage3.component.css']
})
export class Menupage3Component implements OnInit {

  constructor(private param:ActivatedRoute,private veg:VegService) { }
  getMenuId:any;
  menuData:any;
  ngOnInit(): void {
    
    this.getMenuId=this.param.snapshot.paramMap.get('id');
    console.log(this.getMenuId,'getmenu');
    if(this.getMenuId)
    {
      this.menuData=this.veg.fooddeatails.filter((value)=>{
        return value.id == this.getMenuId;
      });
      console.log(this.menuData,"menuData>>");
    }
  }
}
