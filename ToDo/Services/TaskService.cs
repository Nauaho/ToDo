using ToDo.Models.DTO;
using ToDo.Repositories;
using Task = ToDo.Models.Task;

namespace ToDo.Services;

public class TaskService : ITaskService
{
    private readonly ITaskRepository _taskRepository;
    public TaskService(ITaskRepository taskRepository)
    {
        _taskRepository = taskRepository;
    }
    public async Task<GetTask> CreateTaskAsync(CreateTask dto)
    {
        var newTask = await _taskRepository.CreateTaskAsync(new Models.Task()
        {
            Title = dto.Title,
            Description = dto.Description,
            IsDone = dto.IsDone
        });
        return new GetTask(newTask);
    }

    public async Task<GetTask> UpdateTaskAsync(int id, UpdateTask dto)
    {
        var oldTask = await _taskRepository.GetTaskAsync(id);
        if (oldTask is null)
            throw new KeyNotFoundException($"No such Task with id {id}");
        var updatedTask = new Task()
        {
            Id = id,
            Title = dto.Title ?? oldTask.Title,
            Description = dto.Description ?? oldTask.Description,
            IsDone = dto.IsDone ?? oldTask.IsDone
        };
        await _taskRepository.UpdateTaskAsync(updatedTask);
        return new GetTask(updatedTask);
    }

    public async Task<GetTask?> GetTaskAsync(int id)
    {
        var task = await _taskRepository.GetTaskAsync(id);
        if (task is null) return null;

        return new GetTask(task);
    }

    public async Task<IEnumerable<GetTask>> ListTasksAsync()
    {
        var tasks = await _taskRepository.GetAllTaskAsync();
        return tasks.Select(t => new GetTask(t)).ToList();
    }

    public Task<bool> DeleteTaskAsync(int id)
    {
        return _taskRepository.DeleteTaskAsync(id);
    }
}