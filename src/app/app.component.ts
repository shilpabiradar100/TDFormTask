import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { from, of } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent  implements OnInit{
  
  title = 'TDForm';
 mocArr =[
  {
    mode : 'phone', id : 1,
  },
  {
    mode : 'Email', id : 2,
  }
 ]

                   /*1)*** * @ViewChild  = templete ch elementRef select krna sathi use krtat********************************/
  @ViewChild('SignUp') SignUp !: NgForm

  
                        /* 2)****submit event ch defination************************************************************************* */  

  userNameMaxLengthFlag:boolean = false //12 maxlegnth nunter ha error message disna sathi write kel aahe .
  
  
  nums: Array<number> =[10,20,30,40]
  numsObs$ = from(this.nums)
  of$ = of(1,2,3,4);
 num$Obs$ = from(this.nums)


 userDetails = {
  usersInfo:{
      "username": "iamJhon",
    Email: "jhone@gmail.com",
  },
  "secQuestion":"favrtBook",
  "answer": "the Alchemist",
  "isSubscribe": true,
  "moc":"phone"
 }

constructor(){}

 ngOnInit(): void {
//   setTimeout(() => {
// this.SignUp.controls['userName'].valueChanges . subscribe((res) =>  {
//       console.log(res)
//        if(res.length  >= 12){
//         this.userNameMaxLengthFlag = true
//        }else{
//         this.userNameMaxLengthFlag = false
//        }
//     })
//   },500)


  }

//callback function ch defination
  onEdit(){
      this.SignUp.form.patchValue(this.userDetails)
  }


  OnSignUp(){
  if(this.SignUp.valid){
    console.log(this.SignUp);
    console.log(this.SignUp.value);
    this.SignUp.reset()
  }
}

}


// ******************************************************************************************************************
//1)Appmodule mday import kraych.
//2) html file mday controls write kraych 
//3)ts file mday select elememt reference than submit event ch defination write .