import { Component, OnInit } from '@angular/core';
import { TryService } from '../try.service';

@Component({
  selector: 'app-testing',
  templateUrl: './testing.component.html',
  styleUrls: ['./testing.component.css']
})
export class TestingComponent implements OnInit {
fooddata : any;
  constructor(private service:TryService) { }



  ngOnInit(): void {
    this.fooddata=this.service.getfooddata().subscribe(data=>{
      console.log(data);
    })
  }

  

}
