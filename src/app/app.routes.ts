import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Productcatalog } from './productcatalog/productcatalog';
import { Productdetails } from './productdetails/productdetails';


export const routes: Routes = [
    {path:'',component:Home},
    {path:'productCatalog',component:Productcatalog},
    {path:'productDetails/:id',component:Productdetails}
    
];
