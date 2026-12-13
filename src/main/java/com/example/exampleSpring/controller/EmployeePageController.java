
package com.example.exampleSpring.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class EmployeePageController {

    @GetMapping("/employees-page")
    public String employeeListPage() {
        return "employee-list";
    }
}
