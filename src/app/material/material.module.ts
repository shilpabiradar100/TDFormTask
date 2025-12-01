import { NgModule } from '@angular/core';
import {MatButtonModule} from '@angular/material/button'; //Angualr matrial API getlay aahe 
import {MatCardModule} from '@angular/material/card';

const matArr = [
   // multiple matArr mday data gaych import, export mday spread operator ch use krun write kraych matArr
    MatButtonModule,
         MatCardModule
]

@NgModule({
     imports: [ ...matArr ],
      exports: [...matArr]
})
export class materialModule{

}