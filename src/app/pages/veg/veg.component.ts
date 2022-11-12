import { Component, OnInit } from '@angular/core';
import { VegService } from 'src/app/services/veg.service';

@Component({
  selector: 'app-veg',
  templateUrl: './veg.component.html',
  styleUrls: ['./veg.component.css']
})
export class VegComponent implements OnInit {
fooddata:any;
  constructor(private veg:VegService) { }
  currentRating= 4;
  ngOnInit(): void {
    this.fooddata=this.veg.fooddeatails
  }

}
