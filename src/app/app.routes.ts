import { Routes } from '@angular/router';

import { SearchProduct } from './components/search-product/search-product';
import { DeleteProduct } from './components/delete-product/delete-product';
import { ViewProducts } from './components/view-products/view-products';
import { ShowProducts } from './components/show-products/show-products';

export const routes: Routes = [

    {
        path:'add',
       // component:AddProduct
        loadComponent:()=>import('./components/add-product/add-product').then(m=>m.AddProduct)
    },
    {
        path:'search',
         loadComponent:()=>import('./components/search-product/search-product').then(m=>m.SearchProduct)
        
    },
    {
        path:'delete',
         loadComponent:()=>import('./components/search-product/search-product').then(m=>m.SearchProduct)
        

    },
    {
        path:'view',
         loadComponent:()=>import('./components/view-products/view-products').then(m=>m.ViewProducts)
        
    },
    {
   path:'show-products',
    loadComponent:()=>import('./components/show-products/show-products').then(m=>m.ShowProducts)
        
},
{
    path:'form',
    loadComponent:()=>import('./components/form/form').then(m=>m.Form)

}
];
