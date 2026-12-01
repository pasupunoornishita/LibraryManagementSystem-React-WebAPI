using LibraryManagementAPI.Data;
using LibraryManagementAPI.Interfaces;
using LibraryManagementAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace LibraryManagementAPI.Repositories
{
    public class MemberRepository : IMemberRepository
    {
        private readonly LibraryDbContext context;

        public MemberRepository(LibraryDbContext context)
        {
            this.context = context;
        }

        public async Task<IEnumerable<Member>> GetAllAsync()
        {
            return await context.Members.ToListAsync();
        }

        public async Task<Member?> GetByIdAsync(int id)
        {
            return await context.Members.FindAsync(id);
        }

        public async Task AddAsync(Member member)
        {
            await context.Members.AddAsync(member);
        }

        public Task UpdateAsync(Member member)
        {
            context.Members.Update(member);
            return Task.CompletedTask;
        }

        public Task DeleteAsync(Member member)
        {
            context.Members.Remove(member);
            return Task.CompletedTask;
        }

        public async Task SaveAsync()
        {
            await context.SaveChangesAsync();
        }
    }
}