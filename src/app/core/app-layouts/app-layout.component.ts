import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { APP_MENU } from '../config/menu.config';
import { TopbarComponent } from '../../shared/components/topbar/topbar.component';

@Component({

selector:'app-layout',

standalone:true,

imports:[
CommonModule,
RouterOutlet,
SidebarComponent,
TopbarComponent
],

templateUrl:'./app-layout.component.html',

styleUrl:'./app-layout.component.scss'

})

export class AppLayoutComponent{

menu=APP_MENU;

}