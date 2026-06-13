import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  studentObj = {
  fullName: "Rita Kumari",
  email: "Rita@gmail.com",
  mobileNumber: "9066554329",
  gender: "Female",
  course: "Angular-Js",
  address: "Latur, Maharashtra",
  termsAccepted: true
};
  title = 'Student_RegistrationForm';
  @ViewChild('StudentForm') StudentForm !: NgForm

  onsubmit(){
  if(this.StudentForm.invalid){
    return this.StudentForm.control.markAllAsTouched()
  }
  console.log(this.StudentForm.value);
  this.StudentForm.reset()
  
}
}


