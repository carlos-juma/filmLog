import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonCard, IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.page.html',
  styleUrls: ['./login-page.page.scss'],
  standalone: true,
  imports: [IonicModule,   CommonModule, FormsModule]
})
export class LoginPagePage implements OnInit {
  username: string = '';
  password: string = '';

  constructor(private router: Router) { }

  login(){
    console.log("logging in...");
    const baseUsername = "User1";
    const password = "password";
    
    if(this.username === baseUsername.toLocaleLowerCase() && this.password.toLocaleLowerCase() === password){
      localStorage.setItem("authenticated", "true");
      localStorage.setItem("username", this.username);
      this.router.navigate(['/home/tabs/tab1']);
    }
  }

  ngOnInit() {
  }

}
