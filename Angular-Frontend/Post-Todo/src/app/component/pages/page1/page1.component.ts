import { Component, ErrorHandler } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-page1',
  imports: [FormsModule],
  templateUrl: './page1.component.html',
  styleUrl: './page1.component.css'
  
})
export class Page1Component {
  title: string = '';
  description: string = '';
  imageUrl: string = '';

  PostList : any = [];

  url="http://localhost:8080/"
  constructor (public router:Router, public http:HttpClient){

    this.get();
  }
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.imageUrl = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  get(){
    this.http.get(this.url+"getPost").subscribe({
      next:(res:any)=>{
        this.PostList=res;
      },
      error: (err)=>{
        console.error("get error: ",err);
        
      }

    });
  }

  onSubmit(){
    
    this.http.post(this.url+"addPost",{
      title:this.title,
      description:this.description,
      imageUrl:this.imageUrl
    }).subscribe({
      next:(res:any)=>{
        this.router.navigate(['/page2']),{
          state:{
            post:{
              title:this.title,
              description:this.description,
              imageUrl:this.imageUrl
            }
          }
        }
        this.PostList=res;
        
      },
      error:(err)=>{
        console.error("post error: ", err);
        
      }
    });
  }


//     this.router.navigate(['/page2'], {
//       state: {
//         post: {
//           title: this.title,
//           description: this.description,
//           image: this.image
//         }
//       }
//     });
//   }
}
