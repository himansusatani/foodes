import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  constructor() { }
  
    foodmenu=[
      {
        foodname:'manchuriyan',
        foodprice:200,
        foodimage:'https://in.images.search.yahoo.com/search/images;_ylt=AwrPqHQdaRxjJ_Er_nK7HAx.;_ylu=Y29sbwNzZzMEcG9zAzEEdnRpZAMEc2VjA3BpdnM-?p=manchurian&fr2=piv-web&type=E211IN826G91649&fr=mcafee#id=1&iurl=https%3A%2F%2F1.bp.blogspot.com%2F-kkU0H6NnqA4%2FXqUQEWqLYDI%2FAAAAAAAAALg%2FkZKZXJri-3Uj7dHiPnJt2gdZxMU67ybvACLcBGAsYHQ%2Fs1600%2F0001cm%25255B1%25255D.jpg&action=click'
      }
    ]
  
}
