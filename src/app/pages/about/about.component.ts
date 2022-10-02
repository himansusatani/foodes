import { Component, OnInit } from '@angular/core';
import { MenuService } from 'src/app/services/menu.service'

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit {
fooddata:any;
  constructor(private menu:MenuService) { 
    this.fooddata=this.menu.foodmenu; 
  }

  ngOnInit(): void {
  }

}
