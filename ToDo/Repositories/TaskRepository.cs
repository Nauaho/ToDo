using Microsoft.EntityFrameworkCore;
using ToDo.Data;
using Task = ToDo.Models.Task;

namespace ToDo.Repositories;

public class TaskRepository : ITaskRepository
{
    private readonly IToDoDbContext _context;

    public TaskRepository(IToDoDbContext context)
    {
        _context = context;
    }

    public Task<Task?> GetTaskAsync(int id)
    {
        return _context
            .Tasks.FindAsync(id).AsTask();
    }

    public async Task<bool> DeleteTaskAsync(int id)
    {
        var task = await _context
            .Tasks.FindAsync(id);
        if (task is null) return false;

        _context.Tasks.Remove(task);
        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<bool> UpdateTaskAsync(Task updatedTask)
    {
        var oldTask = await _context
            .Tasks.FindAsync(updatedTask.Id);
        if (oldTask is null) return false;

        oldTask.Title = updatedTask.Title;
        oldTask.Description = updatedTask.Description;
        oldTask.IsDone = updatedTask.IsDone;

        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<Task> CreateTaskAsync(Task newTask)
    {
        await _context.Tasks.AddAsync(newTask);
        await _context.SaveChangesAsync();

        return newTask;
    }

    public async Task<IEnumerable<Task>> GetAllTaskAsync()
    {
        return await _context.Tasks.ToListAsync();
    }
}