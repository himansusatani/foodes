import { FormBuilder, FormControl, FormGroup ,Validators} from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { CallapiService } from '../../services_api/callapi.service';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-vegtry',
  templateUrl: './vegtry.component.html',
  styleUrls: ['./vegtry.component.css']
})
export class VegtryComponent implements OnInit {
  imageurl="../../../assets/images/logo.png";
  loginForm!: FormGroup;
  imageSrc: string = '../../../assets/images/logo.png';

  constructor(private fb: FormBuilder,private reg : CallapiService,public toastr:NgToastService) { }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      foodname: ['',Validators.required],
      fooddetails: ['',Validators.required],
      foodprice : ['',Validators.required],
      // time : ['',Validators.required],
      foodimg : ['',Validators.required]
    })

    
  }
  onsub(){
    console.log(this.loginForm.value)
      this.reg.vegstock(this.loginForm.value)
      .subscribe({
        next:(res)=>{
          this.toastr.success({detail:"Add Order Successfully...!!",duration:5000})
          // alert(res.message)
          this.loginForm.reset();
          // this.router.navigate(["login"]);
        },
        error:(err)=>{
          alert(err?.error.message)
        }
      })
  }

  handleInputChange(e:any) {
    var file = e.dataTransfer ? e.dataTransfer.files[0] : e.target.files[0];
    var pattern = /image-*/;
    var reader = new FileReader();
    if (!file.type.match(pattern)) {
      // alert('invalid format');
      this.toastr.success({detail:"We Can't Add...!!",duration:5000})
      return;
    }
    reader.onload = this._handleReaderLoaded.bind(this);
    reader.readAsDataURL(file);
  }
  _handleReaderLoaded(e:any) {
    let reader = e.target;
    this.imageSrc = reader.result;
    console.log(this.imageSrc);
    this.loginForm.get('foodimg')?.setValue(this.imageSrc);
  }

}
