package com.example.demo.ServiceModel;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.Model.TodoModel;
import com.example.demo.RepoModel.TodoRepo;

@Service
public class TodoService implements TodoInterface{

    TodoRepo Trepo;

    public TodoService(TodoRepo TodoR){
        this.Trepo=TodoR;

    }


    @Override
    public List<TodoModel> getList() {
        // TODO Auto-generated method stub
        return Trepo.findAll();
    }

    @Override
    public boolean addTodo(TodoModel t) {
        // TODO Auto-generated method stub
        try {
            Trepo.save(t);
            return true;
        } catch (Exception e) {
            // TODO: handle exception
            return false;
        }
    }
    

    
}
