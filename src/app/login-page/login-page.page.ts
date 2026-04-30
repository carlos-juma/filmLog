import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.page.html',
  styleUrls: ['./login-page.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class LoginPagePage {
  private router = inject(Router);
  private authService = inject(AuthService);

  username: string = '';
  password: string = '';
  errorMessage: string = '';
  showError: boolean = false;

  login(): void {
    this.errorMessage = '';
    this.showError = false;

    if (!this.username || !this.password) {
      this.errorMessage = 'Please enter username and password';
      this.showError = true;
      return;
    }

    const success = this.authService.login(this.username, this.password);

    if (success) {
      this.router.navigate(['/home/tabs/tab1']);
    } else {
      this.errorMessage = 'Invalid username or password';
      this.showError = true;
    }
  }

  goToSignup(): void {
    this.router.navigate(['/sign-up-page']);
  }
}
