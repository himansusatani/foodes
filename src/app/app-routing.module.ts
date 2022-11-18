import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { MenuComponent } from './pages/menu/menu.component';
import { MenupageComponent } from './pages/menupage/menupage.component';

import { OrderSuccessfullyComponent } from './commp/order-successfully/order-successfully.component';
import { TryCommpComponent  } from './commp/try-commp/try-commp.component';
import { AuthGuard } from './auth/auth.guard';
import { RegisterComponent } from './pages/register/register.component';
import { AllmenuComponent } from './pages/allmenu/allmenu.component';
import { VegComponent } from './pages/veg/veg.component';
import { NonvegComponent } from './pages/nonveg/nonveg.component';
import { PaymentComponent } from './pages/payment/payment.component';
import { Menupage2Component } from './pages/menupage2/menupage2.component';
import { Menupage3Component } from './pages/menupage3/menupage3.component';
import { AdminUserComponent } from './admin/admin-user/admin-user.component';
import { MainAdminComponent } from './admin/main-admin/main-admin.component';
import { AdminLoginComponent } from './admin/admin-login/admin-login.component';
import { AdminContactComponent } from './admin/admin-contact/admin-contact.component';
import { AdminOrderComponent } from './admin/admin-order/admin-order.component';
import { AdminVegfoodComponent } from './admin/admin-vegfood/admin-vegfood.component';
import { AdminUpdateComponent } from './admin/admin-update/admin-update.component';
import { BankPayComponent } from './pages/bank-pay/bank-pay.component';
import { VegtryComponent } from './admin/vegtry/vegtry.component';
import { NonvegtryComponent } from './admin/nonvegtry/nonvegtry.component';
import { AdminBankComponent } from './admin/admin-bank/admin-bank.component';


const routes: Routes = [
  {path:'', redirectTo:"login",pathMatch:"full"},
  // {path:'',redirectTo:"main-admin",pathMatch:"full"},
  {path:'adminlogin' ,component:AdminLoginComponent},
  {path:'admin-main',component:MainAdminComponent},
  {path:'admin-user',component:AdminUserComponent},
  {path:'admin-contactus',component:AdminContactComponent},
  {path:'admin-order',component:AdminOrderComponent},
  {path:'admin-vegfood',component:AdminVegfoodComponent},
  {path:'admin-update',component:AdminUpdateComponent},
  {path:'admin-bank',component:AdminBankComponent},
  {path:'login', component:LoginComponent},
  {path:'home', canActivate:[AuthGuard],  component:HomeComponent},
  {path:'menu',canActivate:[AuthGuard], component:MenuComponent},
  {path:'allmenu',canActivate:[AuthGuard],component:AllmenuComponent},
  {path:'about',canActivate:[AuthGuard], component:AboutComponent},
  {path:'contact',canActivate:[AuthGuard], component:ContactComponent},
  {path:'menu/:id',canActivate:[AuthGuard], component:MenupageComponent},
  {path:'menupage/:id',canActivate:[AuthGuard],component:Menupage2Component},
  {path:'menupages/:id',canActivate:[AuthGuard],component:Menupage3Component},
  {path:'bank-pay' ,canActivate:[AuthGuard],component:BankPayComponent},
  {path:'order-success',canActivate:[AuthGuard], component:OrderSuccessfullyComponent},
  {path:'veg',component:VegComponent},
  {path:'nonveg',component:NonvegComponent},
  {path: 'try-comp' ,canActivate:[AuthGuard], component:TryCommpComponent},
  {path:'register',component:RegisterComponent},
  {path:'payment',component:PaymentComponent},
  {path:'vegtry',component:VegtryComponent},
  {path:'nonvegtry',component:NonvegtryComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
