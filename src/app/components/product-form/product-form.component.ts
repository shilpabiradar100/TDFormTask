import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
  @ViewChild('productForm') productForm!: NgForm
  constructor() { }

  ngOnInit(): void {
  }
  
  onProductAdd(){
    console.log(this.productForm)
  }

}
