import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NonvegService } from 'src/app/services/nonveg.service';
import { VegService } from 'src/app/services/veg.service';

@Component({
  selector: 'app-menupage2',
  templateUrl: './menupage2.component.html',
  styleUrls: ['./menupage2.component.css']
})
export class Menupage2Component implements OnInit {

  constructor(private param:ActivatedRoute,private nonveg:NonvegService,private veg:VegService) { }
  getMenuId:any;
  menuData:any;
  ngOnInit(): void {
   

    //veg food 
   

    //non veg food
    this.getMenuId=this.param.snapshot.paramMap.get('id');
    console.log(this.getMenuId,'getmenu');
    if(this.getMenuId)
    {
      this.menuData=this.nonveg.fooddeatails.filter((value)=>{
        return value.id == this.getMenuId;
      });
    }
    }

}
