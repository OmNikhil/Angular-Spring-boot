import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  todo:any="";
  idCount:any=0
  ListOfTodo:any=[];

  url="http://localhost:8080/"
  constructor(public http:HttpClient){
    this.get();
  }

  get(){
    this.http.get(this.url+"getTodos").subscribe({
      next:(res:any)=>{
        this.ListOfTodo=res;
      }
    });
  }

  add(){

    this.http.post(
      this.url+"addTodo",
    {
      todo:this.todo
    }).subscribe({
      next:(res:any)=>{
        this.ListOfTodo=res;
      }
    });

    // let ListObject = { 
    //   id:++this.idCount,
    //   todo:" ",
    //   isComplete:false
    // };
    // this.ListOfTodo.push(ListObject);
    // console.log(this.ListOfTodo); 

    
  }


  update(index:any){
    let newTodo = prompt("Enter New Todo: ");
    this.ListOfTodo[index].todo = newTodo;    
    // console.log(this.ListOfTodo);
  }

  delete(index:any){
    this.ListOfTodo.splice(index,1);
  }

  deleteAll(){
    this.ListOfTodo=[];
  }

  isExit=true;
  exit(){
    if (this.isExit =! this.isExit) {
      console.log("Exit the code...",);
      
    }else{
      console.log("Exit not code...");
      
    }
    
  }
}
