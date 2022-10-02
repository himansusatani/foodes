import { Component, OnInit,EventEmitter,Output } from '@angular/core';
// import { EventEmitter } from 'stream';


@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  enterdSearchValue : any ; 
  @Output()
  searchTextChanged: EventEmitter<any> = new EventEmitter<any>();

  onSearchTextChanged(){
    this.searchTextChanged.emit(this.enterdSearchValue);
  }
}
