import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button'; //Angualr matrial API getlay aahe 
import {MatCardModule} from '@angular/material/card';
import { ProductsDashboardComponent } from './components/products-dashboard/products-dashboard.component';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
@NgModule({
  declarations: [
    AppComponent,
    ProductsDashboardComponent,
    ProductFormComponent,
    ProductCardComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    BrowserAnimationsModule,
     MatButtonModule,
     MatCardModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
