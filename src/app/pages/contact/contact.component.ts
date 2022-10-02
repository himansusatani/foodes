import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {

  constructor() { }
  contact = new FormGroup({
    name:new FormControl('',[Validators.required]),
    email : new FormControl('',[Validators.required,Validators.email]),
    phone : new FormControl('',[Validators.required]),
    message : new FormControl('')
  })
  send(){
    console.log(this.contact.value);
  }
  get name(){
    return  this.contact.get('name')
  }
  get email(){
    return this.contact.get('email')
  }
  get phone(){
    return this.contact.get('phone')
  }
  ngOnInit(): void {
  }

}
