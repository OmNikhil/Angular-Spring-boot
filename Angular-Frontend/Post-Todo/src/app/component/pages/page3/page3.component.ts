import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-page3',
  imports: [],
  templateUrl: './page3.component.html',
  styleUrl: './page3.component.css'
})
export class Page3Component {
  title = 'Sample Title';
  description = 'Sample description';
  imageUrl = 'https://via.placeholder.com/300x200';

  constructor(private router: Router) {
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras?.state as { post?: any };
    if (state?.post) {
      this.title = state.post.title;
      this.description = state.post.description;
      this.imageUrl = state.post.image;
    }
  }
}
