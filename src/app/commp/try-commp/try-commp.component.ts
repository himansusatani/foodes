import { Component, OnInit,Input } from '@angular/core';
import { FormGroup,FormControl,FormBuilder } from '@angular/forms';
import { TryService } from '../try.service';

@Component({
  selector: 'app-try-commp',
  templateUrl: './try-commp.component.html',
  styleUrls: ['./try-commp.component.css']
})
export class TryCommpComponent implements OnInit {

  login = new FormGroup({
    username: new FormControl(''),
    password:new FormControl('')
  })

    send(){
      console.log(this.login.value);
    }
  @Input()
  placeholder?: string;

  constructor(private food:TryService) { }


  
  ngOnInit(): void {
  }

}
