package com.example.demo.ServiceModel;
import java.util.List;
import com.example.demo.Model.TodoModel;

public interface TodoInterface {

    //get
    public List<TodoModel> getList();

    //add

    public boolean addTodo(TodoModel t);
} 
// TodoInterface {
    
// }
