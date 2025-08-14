package com.example.demo.TodoApi;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Model.TodoModel;
import com.example.demo.ServiceModel.TodoService;



@RestController
@CrossOrigin(origins = "http://localhost:4200/")
public class TodoApi {


    TodoService Tservice;

    public TodoApi(TodoService Todos){
        this.Tservice=Todos;

    }
    
    List<TodoModel> todoList = new ArrayList<>();

    int count=0;

    @GetMapping("/getTodos")
    public List<TodoModel> getTodo() {
        return Tservice.getList();
    }
    


    

    @PostMapping("/addTodo")
    public boolean addTodo(@RequestBody TodoModel t) {
        //TODO: process POST request
        
        return Tservice.addTodo(t);
    }
    
    

    // TodoApi(){
    //     todoList.add(new TodoModel(1, "Buy groceries", false));
    //     todoList.add(new TodoModel(2, "Walk the dog", false));
    //     todoList.add(new TodoModel(3, "Read a book", true));
    // }

    // @GetMapping("/getTodo")
    // public List<TodoModel> getTodos(){
    //     return todoList;
    // }


    // @PostMapping("/addTodo")
    // public List<TodoModel> addTodos(@RequestBody TodoModel t){
    //     System.out.println("-------------------------------------");
    //     System.out.println(t.getTodo());
    //     System.out.println("-------------------------------------");
    //     todoList.add(new TodoModel(++count , t.getTodo(), false));
    //     return todoList;
    // }

}
