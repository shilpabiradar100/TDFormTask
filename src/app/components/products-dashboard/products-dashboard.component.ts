import { Component, OnInit } from '@angular/core';
import { Iproduct } from 'src/app/models/products';

@Component({
  selector: 'app-products-dashboard',
  templateUrl: './products-dashboard.component.html',
  styleUrls: ['./products-dashboard.component.scss']
})
export class ProductsDashboardComponent implements OnInit {
prodsArr: Array<Iproduct> = [
  {
    productName: 'Iphone 15',
    productDescription : 'lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptatibus quam dolores unde pariatur impedit, fugit consequatur explicabo. Iure non fugit iste aperiam repudiandae suscipit, architecto tempore atque est quam delectus.',
    productType: 'Catlog'
  },
  {
    productName: 'Sumsung',
    productDescription : 'lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptatibus quam dolores unde pariatur impedit, fugit consequatur explicabo. Iure non fugit iste aperiam repudiandae suscipit, architecto tempore atque est quam delectus.',
    productType: 'Product'
  }
  ]


  constructor() { }

  ngOnInit(): void {
  }

}
