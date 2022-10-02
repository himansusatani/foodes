import { Component, OnInit } from '@angular/core';
import { TryService } from 'src/app/commp/try.service';
import { OrderDetailsService } from 'src/app/services/order-details.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {

  constructor(private service:OrderDetailsService) { }
  fooddata:any;
  ngOnInit(): void {
    this.fooddata=this.service.fooddeatails
  }
  searchText : any ;
  onSearchTextEnterd(searchValue:any){
    this.searchText= searchValue;
    console.log(this.searchText)
  }

}
