import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  isLoggedIn(): boolean {
    return localStorage.getItem('authenticated') === 'true';
  }

  getCurrentUsername(): string {
    return localStorage.getItem('username') || '';
  }

  login(username: string, password: string): boolean {
    const users = this.getAllUsers();
    
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
      localStorage.setItem('authenticated', 'true');
      localStorage.setItem('username', username);
      return true;
    }
    
    return false;
  }

  signup(username: string, password: string, email: string): boolean {
    const users = this.getAllUsers();
    
    const userExists = users.find(u => u.username === username);
    if (userExists) {
      return false; 
    }
    
    const newUser = {
      username: username,
      password: password,
      email: email
    };
    
    users.push(newUser);
    
    localStorage.setItem('users', JSON.stringify(users));
    
    return true;
  }

  logout(): void {
    localStorage.removeItem('authenticated');
    localStorage.removeItem('username');
  }

  private getAllUsers(): any[] {
    const usersString = localStorage.getItem('users');
    if (usersString) {
      return JSON.parse(usersString);
    }
    return [];
  }

  initializeDefaultUser(): void {
    const users = this.getAllUsers();
    if (users.length === 0) {
      const defaultUser = {
        username: 'user1',
        password: 'password',
        email: 'user1@example.com'
      };
      localStorage.setItem('users', JSON.stringify([defaultUser]));
    }
  }
}
