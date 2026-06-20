import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from '../../../core/models/menu.model';
import { ChangeModeWebComponent } from '../change-mode-web/change-mode-web.component';

@Component({

selector:'app-sidebar',

standalone:true,

imports:[ChangeModeWebComponent,
CommonModule,
RouterModule
],

templateUrl:'./sidebar.component.html',

styleUrls:['./sidebar.component.scss']

})

export class SidebarComponent{

@Input()

menu:MenuItem[]=[];

opened:string[]=[];

toggle(id:string){

if(this.opened.includes(id)){

this.opened=this.opened.filter(x=>x!==id);

return;

}

this.opened.push(id);

}

isOpen(id:string){

return this.opened.includes(id);

}

  onThemeChange(theme: 'light' | 'dark'): void {

    document.documentElement.setAttribute(
      'data-theme',
      theme
    );

    localStorage.setItem(
      'theme',
      theme
    );

  }

}