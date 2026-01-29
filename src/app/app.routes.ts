import { Routes } from '@angular/router';
import { About } from './Ui/about/about';
import { Service } from './Ui/service/service';
import { Contact } from './Ui/contact/contact';
import { Home } from './Ui/home/home';
import { Product } from './Ui/product/product';
import { Singleview } from './Ui/singleview/singleview';
import { Careers } from './Ui/careers/careers';
import { Cloud } from './Ui/cloud/cloud';
import { Cyber } from './Ui/cyber/cyber';
import { Data } from './Ui/data/data';
import { Devops } from './Ui/devops/devops';
import { Gis } from './Ui/gis/gis';

export const routes: Routes = [
    {path:'about',component:About},
    {path:'',component:Home},
    {path:'cloud',component:Cloud},
     {path:'cyber',component:Cyber},
 {path:'data',component:Data},
     {path:'devops',component:Devops},
     {path:'gis',component:Gis},
    {path:'service',component:Service},
    {path:'contact',component:Contact},
    {path:'product',component:Product},
    {path:'careers',component:Careers},
    {path:'singleview/:titileid',component:Singleview}
]

    

;
