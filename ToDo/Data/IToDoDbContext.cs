using Microsoft.EntityFrameworkCore;

namespace ToDo.Data;

public interface IToDoDbContext
{
    public DbSet<Models.Task> Tasks { get; set; }
    
    public Task<int> SaveChangesAsync();
}