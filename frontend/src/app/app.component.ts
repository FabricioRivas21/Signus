import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

import { LoadingScreenComponent } from './shared/loading-screen/loading-screen.component';

@Component({
  selector: 'app-root',

  standalone: true,

  imports: [
    RouterOutlet,
    CommonModule,
    LoadingScreenComponent
  ],

  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  title = 'signusfrontend';

  loading = true;

  ngOnInit() {

    setTimeout(() => {

      this.loading = false;

    }, 3000);

  }

}