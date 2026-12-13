package com.example.exampleSpring;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@Controller
public class ExampleController {
    @GetMapping("/")
//    public String display(){
//        return "This is Spring.";
//    }
    public String showAddEmployeePage() {
        return "add-employee";
    }
    @GetMapping("/employees")
    public String showEmployeeListPage() {
        return "employee-list";
    }
}
