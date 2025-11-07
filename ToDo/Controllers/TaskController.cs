using Microsoft.AspNetCore.Mvc;
using ToDo.Models.DTO;
using ToDo.Services;

namespace ToDo.Controllers
{
    [Route("api/tasks")]
    [ApiController]
    public class TaskController : ControllerBase
    {
        private readonly ITaskService _taskService;

        public TaskController(ITaskService taskService)
        {
            _taskService = taskService;
        }
        
        [HttpGet]
        public async Task<ActionResult<IEnumerable<GetTask>>> GetTasks()
        {
            return Ok(await _taskService.ListTasksAsync());
        }
        
        [HttpGet("{id}")]
        public async Task<ActionResult<GetTask>> GetTask(int id)
        {
            var task = await _taskService.GetTaskAsync(id);

            if (task == null)
            {
                return NotFound();
            }

            return Ok(task);
        }
        
        [HttpPut("{id}")]
        public async Task<IActionResult> PutTask(int id, UpdateTask updateTaskDto)
        {
            if (updateTaskDto.Description == null && updateTaskDto.Title == null && updateTaskDto.IsDone == null)
                return NoContent();
            try
            {
                return Ok(await _taskService.UpdateTaskAsync(id, updateTaskDto));
            }
            catch (KeyNotFoundException)
            {
                return NotFound();
            }
        }
        
        [HttpPost]
        public async Task<ActionResult<GetTask>> PostTask(CreateTask createTaskDto)
        {
            var newTask = await _taskService.CreateTaskAsync(createTaskDto);
            return Created($"/tasks/{newTask.Id}", newTask);
        }
        
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTask(int id)
        {
            var isDeleted = await _taskService.DeleteTaskAsync(id);
            if (isDeleted)
                return NoContent();
            return NotFound();
        }
        
    }
}
