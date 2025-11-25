import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../../Models/product.model';
import { ProductService } from '../../../Service/product/product.service';
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [
    CurrencyPipe,
    CommonModule
  ],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {

  product: Product | null = null;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if(id){

      this.productService.getProductById(id).subscribe({
        next: (prod) => this.product = prod,
        error: () => this.errorMessage = 'Produit non trouvé'
      });
    }
  }


  backToList(): void {
    this.router.navigate(['/products']);
  }
}