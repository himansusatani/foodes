import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NonvegService } from 'src/app/services/nonveg.service';

import { OrderDetailsService } from 'src/app/services/order-details.service';
import { VegService } from 'src/app/services/veg.service';
@Component({
  selector: 'app-menupage',
  templateUrl: './menupage.component.html',
  styleUrls: ['./menupage.component.css']
})
export class MenupageComponent implements OnInit {


 

  constructor(private param:ActivatedRoute, private service:OrderDetailsService ,private nonveg:NonvegService,private veg:VegService) { }
  getMenuId:any;
  menuData:any;
  ngOnInit(): void {
    //default food
    this.getMenuId=this.param.snapshot.paramMap.get('id');
    console.log(this.getMenuId,'getmenu');
    if(this.getMenuId)
    {
      this.menuData = this.service.fooddeatails.filter((value)=>{
        return value.id == this.getMenuId;
      });
      console.log(this.menuData,'menuData>>');
    }


    //veg food 
   

    //non veg food
    // this.getMenuId=this.param.snapshot.paramMap.get('id');
    // console.log(this.getMenuId,'getmenu');
    // if(this.getMenuId)
    // {
    //   this.menuData=this.nonveg.fooddeatails.filter((value)=>{
    //     return value.id == this.getMenuId;
    //   });
    // }

    // this.getMenuId=this.param.snapshot.paramMap.get('id');
    // console.log(this.getMenuId,'getmenu');
    // if(this.getMenuId)
    // {
    //   this.menuData=this.veg.fooddeatails.filter((value)=>{
    //     return value.id == this.getMenuId;
    //   });
    //   console.log(this.menuData,"menuData>>");
    }
  }

