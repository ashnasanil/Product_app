import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductServices {

  private http = inject(HttpClient);

  
  apiurl = 'https://fakestoreapi.com/products';

  
  dummyApi = 'https://dummyjson.com/products';

  getProducts = () => {
    return this.http.get(this.apiurl);
  }

  
  getDummyProducts = () => {
    return this.http.get(this.dummyApi);
  }

}