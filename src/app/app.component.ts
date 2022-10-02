import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'foodfectory';
  isLoggedIn=false;
  ngOnInit(){
    let dt=localStorage.getItem("isLoggedIn");
    if(dt=="true"){
      this.isLoggedIn=true;
    }
  }
}

