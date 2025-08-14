package com.example.demo.Api;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Model.PostData;
import com.example.demo.Services.PostService;

@RestController
@CrossOrigin(origins = "http://localhost:4200/")
public class PostApi {
    
    long idCount=0;
    List<PostData> PostList = new ArrayList<>();



    PostService ps;


    public PostApi(PostService s){
        this.ps=s;
    }

    @GetMapping("/getPost")
    public List<PostData> getPost(){
        return ps.geList();
    }

    @PostMapping("/addPost")
    public boolean addPost(@RequestBody PostData p){

        // System.err.println("-----------------------serviceapi---------------------");

        return ps.addPost(p);

        // System.out.println("--------------------------------------------");
        // System.out.println("Id: " + p.getId());
        // System.out.println("Title :" + p.getTitle());
        // System.out.println("Description: " + p.getDescription());
        // System.out.println("Image: " + p.getImage());
        // System.out.println("--------------------------------------------");

        // PostList.add(new PostData(++idCount, p.getTitle(), p.getDescription(), p.getImage()));

        // return PostList;

    }
}
