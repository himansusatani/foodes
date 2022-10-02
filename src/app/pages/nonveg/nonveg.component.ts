import { Component, OnInit } from '@angular/core';
import { NonvegService } from 'src/app/services/nonveg.service';

@Component({
  selector: 'app-nonveg',
  templateUrl: './nonveg.component.html',
  styleUrls: ['./nonveg.component.css']
})
export class NonvegComponent implements OnInit {

  constructor(private nonveg:NonvegService) { }
fooddata:any;
  ngOnInit(): void {
    this.fooddata=this.nonveg.fooddeatails
  }

}
