package com.taskmanager.dto;

import java.time.LocalDate;

import com.taskmanager.entity.Priority;
import com.taskmanager.entity.TaskStatus;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class TaskResponse {

    private Long id;

    private String title;

    private String description;

    private TaskStatus status;

    private Priority priority;

    private LocalDate dueDate;
}