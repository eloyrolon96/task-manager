using Microsoft.EntityFrameworkCore;
using TaskManager.API.Data;
using TaskManager.API.DTOs;
using TaskManager.API.Models;

namespace TaskManager.API.Services
{
    public class TaskService
    {
        private readonly ApplicationDbContext _context;

        public TaskService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<List<TaskResponseDTO>> GetTasksAsync(int projectId, string userId)
        {
            return await _context.Tasks
                .Where(t => t.ProjectId == projectId && t.UserId == userId)
                .Select(t => new TaskResponseDTO
                {
                    Id = t.Id,
                    Title = t.Title,
                    Description = t.Description,
                    Status = t.Status,
                    CreatedAt = t.CreatedAt,
                    DueDate = t.DueDate,
                    ProjectId = t.ProjectId,
                    UserId = t.UserId
                })
                .ToListAsync();
        }

        public async Task<TaskResponseDTO?> CreateTaskAsync(CreateTaskDTO dto, string userId)
        {
            var task = new TaskItem
            {
                Title = dto.Title,
                Description = dto.Description,
                Status = dto.Status,
                DueDate = dto.DueDate,
                ProjectId = dto.ProjectId,
                UserId = userId
            };

            _context.Tasks.Add(task);
            await _context.SaveChangesAsync();

            return new TaskResponseDTO
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                Status = task.Status,
                CreatedAt = task.CreatedAt,
                DueDate = task.DueDate,
                ProjectId = task.ProjectId,
                UserId = task.UserId
            };
        }

        public async Task<TaskResponseDTO?> UpdateTaskStatusAsync(int taskId, TaskItemStatus status, string userId)
        {
            var task = await _context.Tasks
                .FirstOrDefaultAsync(t => t.Id == taskId && t.UserId == userId);

            if (task == null)
                return null;

            task.Status = status;
            await _context.SaveChangesAsync();

            return new TaskResponseDTO
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                Status = task.Status,
                CreatedAt = task.CreatedAt,
                DueDate = task.DueDate,
                ProjectId = task.ProjectId,
                UserId = task.UserId
            };
        }

        public async Task<bool> DeleteTaskAsync(int taskId, string userId)
        {
            var task = await _context.Tasks
                .FirstOrDefaultAsync(t => t.Id == taskId && t.UserId == userId);

            if (task == null)
                return false;

            _context.Tasks.Remove(task);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<EditTaskDTO?> GetTaskAsync(int taskId, string userId)
        {
            return await _context.Tasks
                .Where(t => t.Id == taskId && t.UserId == userId)
                .Select(t => new EditTaskDTO
                {
                    Title = t.Title,
                    Description = t.Description
                })
                .FirstOrDefaultAsync();
        }


        public async Task<bool> EditTaskAsync(int taskId, EditTaskDTO dto, string userId)
        {
            var task = await _context.Tasks
                .FirstOrDefaultAsync(t => t.Id == taskId && t.UserId == userId);

            if (task == null)
                return false;

            task.Title = dto.Title;
            task.Description = dto.Description;

            await _context.SaveChangesAsync();
            return true;
        }
    }
}