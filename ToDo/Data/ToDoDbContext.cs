using Microsoft.EntityFrameworkCore;

namespace ToDo.Data;

public class ToDoDbContext : DbContext, IToDoDbContext
{
    public DbSet<Models.Task> Tasks { get; set; }
    public Task<int> SaveChangesAsync()
    {
        return base.SaveChangesAsync();
    }

    public ToDoDbContext(DbContextOptions<ToDoDbContext> options)
        : base(options) {}

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Models.Task>(e =>
        {
            e.HasKey(t => t.Id);
            e.Property(t => t.Title).HasMaxLength(255).IsRequired();
            e.Property(t => t.Description).HasMaxLength(2047);
            e.Property(t => t.IsDone).HasDefaultValue(false).IsRequired();
        });
        
        base.OnModelCreating(modelBuilder);
    }
}