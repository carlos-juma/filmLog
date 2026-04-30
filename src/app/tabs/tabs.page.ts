import { Component, EnvironmentInjector, inject } from '@angular/core';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonHeader, IonToolbar, IonTitle, IonButtons } from '@ionic/angular/standalone';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { search, bookmarksOutline, checkmarkDone, logOut } from 'ionicons/icons';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  imports: [IonicModule, CommonModule],
})
export class TabsPage {
  public environmentInjector = inject(EnvironmentInjector);
  private router = inject(Router);
  private authService = inject(AuthService);
  username: string = this.authService.getCurrentUsername();

  constructor() {
    addIcons({search, bookmarksOutline, checkmarkDone, logOut});
  }

  logout(): void {
    // Logout the user
    this.authService.logout();
    // Redirect to login page
    this.router.navigate(['']);
  }
}
