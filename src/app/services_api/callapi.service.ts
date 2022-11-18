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

  //Get Veg Food
  GetVegFood()
  {
    let vegfood = "https://localhost:7284/api/MasterUserLogin/GetAllVegFood";
    return this.http.get(vegfood);
  }

  GetNonVegFood()
  {
    let vegfood = "https://localhost:7284/api/MasterUserLogin/GetAllNonVegFood";
    return this.http.get(vegfood);
  }

  getorderdata(id:any)
  {
    let orderd = 'https://localhost:7284/api/MasterUserLogin/vegfood/'+id;
    return this.http.get(orderd);
  }

  getnonorderdata(id:any)
  {
    let orderd = 'https://localhost:7284/api/MasterUserLogin/nonvegfood/'+id;
    return this.http.get(orderd);
  }
  
  bank(obj:any)
  {  
    return this.http.post<any>(this.baseUrl+"third/BankPay",obj)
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
    return this.http.post<any>(this.baseUrl+"third/MasterFoodVeg",obj);
  }

  Nonvegstock(obj:any)
  {
    return this.http.post<any>(this.baseUrl+"third/MasterFoodNonVeg",obj);
  }

  //get all userbank details
  getbank()
  {
    let bank = (this.baseUrl+"MasterUserLogin/GetBankDetails");
    return this.http.get(bank);
  }
}
