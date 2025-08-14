import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'my-app';

  url="http://localhost:8080/"

  count=0;

  constructor(public http:HttpClient){
    this.getCount();
  }

  getCount(){
    this.http.get(this.url+"getCount").subscribe({
      next:(res:any)=>{
        this.count = res;
      }
    });
  }


  inc(){
    // this.count++;
    this.http.get(this.url+"setIncCount").subscribe({
      next:(res:any)=>{
        this.count =res;
      }
    });
  }
  dec(){
    // this.count--;

    this.http.get(this.url+"setDecCount").subscribe({
      next:(res:any)=>{
        this.count = res;
      }
    });
  }
  reset(){
    // this.count=0;
    this.http.get(this.url+"resetCount").subscribe({
      next:(res:any)=>{
        this.count = res;
      }
    });
  }

}
