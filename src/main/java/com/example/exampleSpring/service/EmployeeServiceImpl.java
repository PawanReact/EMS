
package com.example.exampleSpring.service;

import com.example.exampleSpring.entity.Employee;
import com.example.exampleSpring.repository.EmployeeRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;

    public EmployeeServiceImpl(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    @Override
    public Employee saveEmployee(Employee employee) {

        System.out.println("Database Save Started");

        System.out.println("Employee Name: " + employee.getName());

        Employee savedEmployee = employeeRepository.save(employee);

        System.out.println("Saved Employee ID: " + savedEmployee.getId());

        System.out.println("Database Save Completed");

        return savedEmployee;
    }

    @Override
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    @Override
    public Employee getEmployeeById(Integer id) {
        return employeeRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Employee not found with id: " + id));
    }

    @Override
    public Employee updateEmployee(Integer id, Employee employee) {

        Employee existingEmployee = employeeRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Employee not found with id: " + id));

        existingEmployee.setName(employee.getName());
        existingEmployee.setEmail(employee.getEmail());
        existingEmployee.setPhone(employee.getPhone());
        existingEmployee.setDepartment(employee.getDepartment());

        // New Field
        existingEmployee.setDesignation(employee.getDesignation());

        existingEmployee.setSalary(employee.getSalary());
        existingEmployee.setJoiningDate(employee.getJoiningDate());

        // Preserve Existing Photo if no new path is provided
        if (employee.getProfilePhoto() != null &&
                !employee.getProfilePhoto().isBlank()) {

            existingEmployee.setProfilePhoto(
                    employee.getProfilePhoto()
            );
        }

        return employeeRepository.save(existingEmployee);
    }

    @Override
    public void deleteEmployee(Integer id) {
        employeeRepository.deleteById(id);
    }
}
