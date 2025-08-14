package com.example.demo.Services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.Model.PostData;
import com.example.demo.Repo.PostRepo;

@Service
public class PostService implements PostInterface {

    PostRepo pr;

    public PostService(PostRepo r){
        this.pr=r;
    }

    @Override
    public boolean addPost(PostData p) {

        // System.err.println("-----------------addpost---------------------");
        try {
            pr.save(p);
            return true;
        } catch (Exception e) {
            // TODO: handle exception
            // System.err.println("--------------post errors----------------------");
            return false;
        }

    }

    @Override
    public List<PostData> geList() {
        // TODO Auto-generated method stub
        return pr.findAll();
    }
    
    
}

