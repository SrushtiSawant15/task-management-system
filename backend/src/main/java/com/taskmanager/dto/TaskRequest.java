package com.taskmanager.dto;

import java.time.LocalDate;

import com.taskmanager.entity.Priority;
import com.taskmanager.entity.TaskStatus;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class TaskRequest {

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Description is required")
    private String description;

    private TaskStatus status;

    private Priority priority;

    private LocalDate dueDate;
}