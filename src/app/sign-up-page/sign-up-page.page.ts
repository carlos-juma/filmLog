import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-sign-up-page',
  templateUrl: './sign-up-page.page.html',
  styleUrls: ['./sign-up-page.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
})
export class SignUpPagePage {
  private router = inject(Router);
  private authService = inject(AuthService);

  username: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  errorMessage: string = '';
  successMessage: string = '';
  showError: boolean = false;
  showSuccess: boolean = false;

  signup(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.showError = false;
    this.showSuccess = false;

    if (!this.username || !this.email || !this.password || !this.confirmPassword) {
      this.errorMessage = 'Please fill in all fields';
      this.showError = true;
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      this.showError = true;
      return;
    }

    if (this.password.length < 4) {
      this.errorMessage = 'Password must be at least 4 characters';
      this.showError = true;
      return;
    }

    const success = this.authService.signup(this.username, this.password, this.email);

    if (success) {
      this.successMessage = 'Account created! Redirecting to login...';
      this.showSuccess = true;
      
      setTimeout(() => {
        this.router.navigate(['']);
      }, 2000);
    } else {
      this.errorMessage = 'Username already exists. Please try another one.';
      this.showError = true;
    }
  }

  goBack(): void {
    this.router.navigate(['']);
  }

}
