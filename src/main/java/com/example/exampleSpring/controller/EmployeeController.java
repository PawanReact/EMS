package com.example.exampleSpring.controller;

import com.example.exampleSpring.entity.Employee;
import com.example.exampleSpring.service.EmployeeService;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import javax.imageio.ImageIO;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    private final Path uploadPath = Paths.get("uploads")
            .toAbsolutePath()
            .normalize();

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // Create Employee
    @PostMapping
    public Employee createEmployee(@RequestBody Employee employee) {
        return employeeService.saveEmployee(employee);
    }

    // Get All Employees
    @GetMapping
    public List<Employee> getAllEmployees() {
        return employeeService.getAllEmployees();
    }

    // Search Employees by Name, Email or ID
    @GetMapping("/search")
    public List<Employee> searchEmployees(
            @RequestParam(value = "keyword", required = false)
            String keyword) {

        System.out.println("Received Keyword: " + keyword);

        return employeeService.searchEmployees(keyword);
    }

    // Get Employee By ID
    @GetMapping("/{id}")
    public Employee getEmployeeById(@PathVariable Integer id) {
        return employeeService.getEmployeeById(id);
    }

    // Update Employee
    @PutMapping("/{id}")
    public Employee updateEmployee(
            @PathVariable Integer id,
            @RequestBody Employee employee) {

        return employeeService.updateEmployee(id, employee);
    }

    // Upload Employee Profile Photo
    @PostMapping(
            value = "/{id}/photo",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public Employee uploadPhoto(
            @PathVariable Integer id,
            @RequestParam("photo") MultipartFile photo) throws IOException {

        // Check Employee Exists
        Employee employee = employeeService.getEmployeeById(id);

        // Check Empty Photo
        if (photo.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please select a photo"
            );
        }

        // Check File Size (5 MB)
        if (photo.getSize() > 5 * 1024 * 1024) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Photo size must be below 5 MB"
            );
        }

        // Read and verify actual image content
        byte[] imageBytes = photo.getBytes();

        var image = ImageIO.read(
                new ByteArrayInputStream(imageBytes)
        );

        if (image == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid image file"
            );
        }

        // Allow only JPEG and PNG
        String contentType = photo.getContentType();

        String extension;

        if ("image/jpeg".equals(contentType)) {
            extension = ".jpg";
        } else if ("image/png".equals(contentType)) {
            extension = ".png";
        } else {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only JPG and PNG images are allowed"
            );
        }

        // Generate Unique File Name
        String fileName = UUID.randomUUID() + extension;

        // Create Upload Directory
        Files.createDirectories(uploadPath);

        // Save Photo
        Path filePath = uploadPath.resolve(fileName).normalize();

        if (!filePath.startsWith(uploadPath)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid file path"
            );
        }

        Files.write(filePath, imageBytes);

        // Store Photo Path in Database
        String oldPhoto = employee.getProfilePhoto();

        employee.setProfilePhoto("/uploads/" + fileName);

        try {
            Employee updatedEmployee =
                    employeeService.saveEmployee(employee);

            // Delete old photo only after successful database save
            if (oldPhoto != null && oldPhoto.startsWith("/uploads/")) {

                String oldFileName = oldPhoto.substring("/uploads/".length());

                if (oldFileName.matches("[a-zA-Z0-9-]+\\.(jpg|png)")) {

                    Path oldFilePath = uploadPath
                            .resolve(oldFileName)
                            .normalize();

                    if (oldFilePath.startsWith(uploadPath)) {
                        Files.deleteIfExists(oldFilePath);
                    }
                }
            }

            return updatedEmployee;

        } catch (RuntimeException ex) {

            // Remove newly uploaded file if database save fails
            Files.deleteIfExists(filePath);

            throw ex;
        }
    }

    // Delete Employee
    @DeleteMapping("/{id}")
    public String deleteEmployee(@PathVariable Integer id) {
        employeeService.deleteEmployee(id);
        return "Employee deleted successfully!";
    }
}
