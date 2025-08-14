import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-page2',
  imports: [CommonModule, FormsModule],
  templateUrl: './page2.component.html',
  styleUrl: './page2.component.css'
})
export class Page2Component {

  title = '';
  description = '';
  imageUrl = '';

  constructor(private router: Router) {
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras?.state as { post?: any };
    if (state?.post) {
      this.title = state.post.title;
      this.description = state.post.description;
      this.imageUrl = state.post.image;
    }
  }

  goToPage3() {
    this.router.navigate(['/page3'], {
      state: {
        post: {
          title: this.title,
          description: this.description,
          image: this.imageUrl
        }
      }
    });
  }
}
