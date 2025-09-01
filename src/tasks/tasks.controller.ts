import { Controller, Delete, Patch, Get, Post, Put, Body, Query, Param, ParseIntPipe } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';


@Controller('/tasks') 
export class TaskController {
    constructor(private tasksService: TasksService) {}

    @Get()
    @ApiOperation({ summary: 'Get all tasks' })
    @ApiResponse({ status: 200, description: 'List of tasks' })
    getAllTasks(@Query() query: any) { 
        console.log(query);
        return this.tasksService.getTasks();
    }

    @Get('/:id') //tasks/:id
    getTask(@Param('id', ParseIntPipe) id: number) { 
        console.log(id);
        return this.tasksService.getTask(id);
    }

    @Post()
    @ApiOperation({ summary: 'Create a task' })
    createTask(@Body() task: CreateTaskDto) {
        return this.tasksService.createTask(task);
    }

    @Put()
    updateTask(@Body() task: UpdateTaskDto) {
        return this.tasksService.updateTask(task);
    }

    @Delete()
    deleteTask() {
        return this.tasksService.deleteTask();
    }

    @Patch()
    updateTaskStatus() {
        return this.tasksService.updateTaskStatus();
    }
}