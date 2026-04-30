import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-watch-list-page',
  templateUrl: './watch-list-page.page.html',
  styleUrls: ['./watch-list-page.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class WatchListPagePage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
