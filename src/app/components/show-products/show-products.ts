import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductServices } from '../../services/product-services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-show-products',
  imports: [CommonModule],
  templateUrl: './show-products.html',
  styleUrl: './show-products.css',
})
export class ShowProducts implements OnInit {

  service = inject(ProductServices);

  products = signal([]) as any;

  loadProducts = () => {

    this.service.getDummyProducts().subscribe(

      (res: any) => {

        console.log(res);

        
        this.products.set(res.products);

      }

    );

  };

  ngOnInit(): void {

    this.loadProducts();

  }

}