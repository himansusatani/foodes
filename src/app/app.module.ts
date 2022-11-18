import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './sharepage/navbar/navbar.component';
import { FooterComponent } from './sharepage/footer/footer.component';
import { HomeComponent } from './pages/home/home.component';
import { MenuComponent } from './pages/menu/menu.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { MenupageComponent } from './pages/menupage/menupage.component';
import { LoginComponent } from './pages/login/login.component';
import { TryCommpComponent } from './commp/try-commp/try-commp.component';
import { ReactiveFormsModule } from '@angular/forms';
import { FeedbackComponent } from './pages/feedback/feedback.component';
import { SearchComponent } from './commp/search/search.component';
import { OrderSuccessfullyComponent } from './commp/order-successfully/order-successfully.component';
import { LogoutComponent } from './pages/logout/logout.component';
import { TestingComponent } from './commp/testing/testing.component';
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
import { NgToastModule } from 'ng-angular-popup';
import { AdminOrderComponent } from './admin/admin-order/admin-order.component';
import { AdminVegfoodComponent } from './admin/admin-vegfood/admin-vegfood.component';
import { AdminUpdateComponent } from './admin/admin-update/admin-update.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { BankPayComponent } from './pages/bank-pay/bank-pay.component';
import { VegtryComponent } from './admin/vegtry/vegtry.component';
import { NonvegtryComponent } from './admin/nonvegtry/nonvegtry.component';
import { AdminBankComponent } from './admin/admin-bank/admin-bank.component';

 

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    HomeComponent,
    MenuComponent,
    AboutComponent,
    ContactComponent,
    MenupageComponent,
    LoginComponent,
   
    TryCommpComponent,
    FeedbackComponent,
    SearchComponent,
    OrderSuccessfullyComponent,
    LogoutComponent,
    LoginComponent,
    TestingComponent,
    RegisterComponent,
    AllmenuComponent,
    VegComponent,
    NonvegComponent,
    PaymentComponent,
    Menupage2Component,
    Menupage3Component,
    AdminUserComponent,
    MainAdminComponent,
    AdminLoginComponent,
    AdminContactComponent,
    AdminOrderComponent,
    AdminVegfoodComponent,
    AdminUpdateComponent,
    BankPayComponent,
    VegtryComponent,
    NonvegtryComponent,
    AdminBankComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
    NgToastModule,
    NgbModule
    
 
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
