import { Component, inject } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  private router = inject(Router);
  private authService = inject(AuthService);

  constructor() {
    this.authService.initializeDefaultUser();

    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/home/tabs/tab1']);
    }
  }
}
