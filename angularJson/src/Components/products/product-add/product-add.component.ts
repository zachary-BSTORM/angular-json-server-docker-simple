import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../../Models/product.model';
import { ProductService } from '../../../Service/product/product.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-add',
  imports: [
    FormsModule
  ],
  templateUrl: './product-add.component.html',
  styleUrl: './product-add.component.css'
})
export class ProductAddComponent {
  product: Product = {
    id: '',
    name: '',
    description: '',
    price: 0,
    stock: 0,
    imageUrl: ''
  };

  constructor(
    private productService: ProductService, 
    private router: Router
  ) {}

  addProduct() {
    this.productService.addProduct(this.product).subscribe({
      next: () => this.router.navigate([''])
    });
  }
}
