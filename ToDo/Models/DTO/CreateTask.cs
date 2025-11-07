namespace ToDo.Models.DTO;

public record CreateTask(string Title, string? Description, bool IsDone = false);