import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductServices } from '../../services/product-services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-products',
  imports: [CommonModule],
  templateUrl: './view-products.html',
  styleUrl: './view-products.css',
})
export class ViewProducts implements OnInit {
  service=inject(ProductServices);
  products=signal([]) as any;
  loadProducts = ()=>{
    
    this.service.getProducts().subscribe(
      (res:any)=>{
        this.products.set(res);
        console.log(res)
      }
     );
  };
  ngOnInit():void{
    this.loadProducts();
  }
}
