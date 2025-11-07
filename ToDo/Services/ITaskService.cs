using ToDo.Models.DTO;

namespace ToDo.Services;

public interface ITaskService
{
    public Task<GetTask> CreateTaskAsync(CreateTask dto);
    public Task<GetTask> UpdateTaskAsync(int id, UpdateTask dto);
    public Task<GetTask?> GetTaskAsync(int id);
    public Task<IEnumerable<GetTask>> ListTasksAsync();
    public Task<bool> DeleteTaskAsync(int id);
}