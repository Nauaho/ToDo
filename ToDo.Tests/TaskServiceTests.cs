using Moq;
using ToDo.Models.DTO;
using ToDo.Repositories;
using ToDo.Services;

namespace ToDo.Tests;

public class TaskServiceTests
{
    private readonly Mock<ITaskRepository> _repository = new();
    
    [Fact]
    public async Task UpdateTaskAsync_ShouldThrowKeyNotFoundException_WhenTaskDoesntExist()
    {
        var updatedTask = new Models.Task(){Id = 1, Title = "Test", Description = "TestDesc", IsDone = true};
        var updateTaskDto = new UpdateTask(updatedTask.Title, updatedTask.Description, updatedTask.IsDone);
        Models.Task? noTask = null; 
        //Arrange
        _repository
            .Setup(r => r.GetTaskAsync(It.IsAny<int>()))
            .ReturnsAsync(noTask);
        _repository
            .Setup(r => r.UpdateTaskAsync(updatedTask))
            .ReturnsAsync(true);
        var taskService = new TaskService(_repository.Object);
        
        //Act
        var action = async () => await taskService.UpdateTaskAsync(updatedTask.Id, updateTaskDto);
        
        //Arrange
        await Assert.ThrowsAsync<KeyNotFoundException>(action);
    }
    
    [Theory]
    [MemberData(nameof(GetUpdateTaskData))]
    public async Task UpdateTaskAsync_ShouldUpdateFields_WhenDtoFieldsAreNotNull(UpdateTask updateTaskDto)
    {
        var updatedTask = new Models.Task(){Id = 1, Title = "Test", Description = "TestDesc", IsDone = false};
        //Arrange
        _repository
            .Setup(r => r.GetTaskAsync(updatedTask.Id))
            .ReturnsAsync(updatedTask);
        _repository
            .Setup(r => r.UpdateTaskAsync(updatedTask))
            .ReturnsAsync(true);
        var taskService = new TaskService(_repository.Object);
        
        //Act
        var result = await taskService.UpdateTaskAsync(updatedTask.Id, updateTaskDto);
        
        //Arrange
        Assert.Equal(updatedTask.Id, result.Id);
        if(updateTaskDto.Title is not null)
            Assert.Equal(updateTaskDto.Title, result.Title);
        if(updateTaskDto.Description is not null)
            Assert.Equal(updateTaskDto.Description, result.Description);
        if(updateTaskDto.IsDone is not null)
            Assert.Equal(updateTaskDto.IsDone, result.IsDone);
    }
    
    
    public static IEnumerable<object[]> GetUpdateTaskData()
    {
        yield return [new UpdateTask("Test1", null, null)];
        yield return [new UpdateTask(null, "Test2", null)];
        yield return [new UpdateTask(null, null, true)];
        yield return [new UpdateTask("Test4", "Test4", null)];
        yield return [new UpdateTask(null, "Test5", true)];
        yield return [new UpdateTask("Test6", null, true)];
        yield return [new UpdateTask("Test7", "Test7", true)];
        yield return [new UpdateTask(null, null, null)];
    }
}