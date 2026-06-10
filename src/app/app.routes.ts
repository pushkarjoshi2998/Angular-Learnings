import { Routes } from '@angular/router';
import { TechnologyListComponent } from './mycomponents/technology-list/technology-list.component';
import { TechaddComponent } from './mycomponents/techadd/techadd.component';

export const routes: Routes = [
    {
        path: '',
        component: TechnologyListComponent
    },
    {
        path: 'add',
        component: TechaddComponent
    }
];