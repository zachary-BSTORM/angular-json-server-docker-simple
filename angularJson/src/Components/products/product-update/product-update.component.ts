import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../../Models/product.model';
import { ProductService } from '../../../Service/product/product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-update',
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './product-update.component.html',
  styleUrl: './product-update.component.css'
})
export class ProductUpdateComponent implements OnInit {
  productForm!: FormGroup;
  productId: string = '';
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.errorMessage = 'ID du produit manquant';
      return;
    }
    this.productId = id;
    this.initForm();

    this.productService.getProductById(this.productId).subscribe({
      next: (product) => this.productForm.patchValue(product),
      error: () => this.errorMessage = 'Produit non trouvé'
    });
  }

  initForm() {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      price: [0, [Validators.required, Validators.min(0)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      imageUrl: ['']
    });
  }

  onSubmit() {
    if (this.productForm.invalid) {
      return;
    }

    const updatedProduct: Product = {
      id: this.productId,
      ...this.productForm.value
    };

    this.productService.updateProduct(this.productId, updatedProduct).subscribe({
      next: () => this.router.navigate(['']),
    });
  }

  onCancel() {
    this.router.navigate(['/products']);
  }
}