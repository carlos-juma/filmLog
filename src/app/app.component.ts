import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor(router : Router){ 
    const authenticated = localStorage.getItem("authenticated");
    if(authenticated == "true"){
      router.navigate(['/home/tabs/tab1']);
    }
    else{
      router.navigate(['/']);
    }
}
}
