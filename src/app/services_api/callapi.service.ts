import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CallapiService {
  baseUrl="https://localhost:7284/api/";
  constructor(private http:HttpClient) { }




                             // USER SIDE 



  // Checkk User Is Valid or not   --- login api
  login(obj:any)
  {
    return this.http.post<any>(this.baseUrl+"MasterUserLogin/checkuser",obj);
  }

  //user registeration
  register(obj:any)
  {
    return this.http.post<any>(this.baseUrl+"MasterUserLogin/AddUser",obj);
  }

  // contact us page 
  contactus(obj:any)
  {
    return this.http.post<any>(this.baseUrl+"MasterUserLogin/ContactUs",obj)
  }

  // order details
  userorder(obj:any)
  {
    return this.http.post<any>(this.baseUrl+"MasterSecond/OrderDetails",obj)
  }

  


                              // ADMIN SIDE

   //admin login
   loginAdmin(obj:any)
   {
     return this.http.post<any>(this.baseUrl+"MasterUserLogin/AdminLogin",obj);
   }
 
   // get all user detais
   GetAllUserDetails()
   {
     let userdetails="https://localhost:7284/api/MasterUserLogin/GetAllUserDetails";
     return this.http.get(userdetails);
   }

   //get all user contact us details
   GetAllUsercontactusDetails()
   {
     let contactus= (this.baseUrl+"MasterUserLogin/AllContactus");
     return this.http.get(contactus);
   }

   //get all order details
   GetAllUserOrderDetails()
   {
    let userorder=(this.baseUrl+"MasterUserLogin/AllOrderDetails");
    return this.http.get(userorder);
   }

   //veg stock manage
  
    vegstock(obj:any)
  {
    return this.http.post<any>(this.baseUrl+"MasterSecond/VegFoodStock",obj)
  }
  
}
