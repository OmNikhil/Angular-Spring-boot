package com.example.demo;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:4200/")
public class DemoCount {
    
    static int count=10;

    @GetMapping("/getCount")
    public int getCount(){
        return count;
    }
    @GetMapping("/setIncCount")
    public int setIncCount(){
        return ++count;
    }
    @GetMapping("/setDecCount")
    public int setDecCount(){
        return --count;
    }
    @GetMapping("/resetCount")
    public int setResetCount(){
        count=0;
        return count;
    }

}
