package com.example.demo.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class TodoModel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    long id;
    
    String todo;
    boolean isComplete;


    public TodoModel(long id, String todo, boolean isComplete) {
        this.id = id;
        this.todo = todo;
        this.isComplete = isComplete;
    }


    public long getId() {
        return id;
    }


    public String getTodo() {
        return todo;
    }


    public boolean isComplete() {
        return isComplete;
    }


    public void setId(long id) {
        this.id = id;
    }


    public void setTodo(String todo) {
        this.todo = todo;
    }


    public void setComplete(boolean isComplete) {
        this.isComplete = isComplete;
    }

    

    
}
