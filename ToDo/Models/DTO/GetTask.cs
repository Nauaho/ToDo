namespace ToDo.Models.DTO;

public record GetTask(int Id, string Title, string? Description, bool IsDone)
{
    public GetTask(Task task) : this(task.Id, task.Title, task.Description, task.IsDone){}
};