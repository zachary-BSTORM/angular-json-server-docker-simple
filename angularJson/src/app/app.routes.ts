import { Routes } from '@angular/router';
import { ProductDetailsComponent } from '../Components/products/product-details/product-details.component';
import { ProductListComponent } from '../Components/products/product-list/product-list.component';
import { ProductUpdateComponent } from '../Components/products/product-update/product-update.component';
import { UserAddComponent } from '../Components/user/user-add/user-add.component';
import { UserDetailsComponent } from '../Components/user/user-details/user-details.component';
import { UserUpdateComponent } from '../Components/user/user-update/user-update.component';
import { LoginComponent } from '../Components/login/login/login.component';
import { ProductAddComponent } from '../Components/products/product-add/product-add.component';
import { userDataResolver } from '../resolver/user.resolver';


export const routes: Routes = [

  { path: '', component: ProductListComponent },
  { path: 'product/:id', component: ProductDetailsComponent },
  { path: 'product-update/:id', component: ProductUpdateComponent },
  { path : 'product-add' , component : ProductAddComponent},

  { path: 'users/add', component: UserAddComponent },
  { path: 'user', component: UserDetailsComponent },
  { path: 'user-update', component: UserUpdateComponent , resolve: { user: userDataResolver }},

  { path: 'login', component: LoginComponent },

  { path: '**', redirectTo: '' }
];
