using ToDo.Models.DTO;
using Task = ToDo.Models.Task;

namespace ToDo.Repositories;

public interface ITaskRepository
{
    public Task<Models.Task?> GetTaskAsync(int id);
    public Task<bool> DeleteTaskAsync(int id);
    public Task<bool> UpdateTaskAsync(Models.Task updatedTask);
    public Task<Models.Task> CreateTaskAsync(Models.Task newTask); 
    public Task<IEnumerable<Models.Task>> GetAllTaskAsync();
}