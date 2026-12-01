using LibraryManagementAPI.DTOs;
using LibraryManagementAPI.Interfaces;
using LibraryManagementAPI.Models;

namespace LibraryManagementAPI.Services
{
    public class MemberService : IMemberService
    {
        private readonly IMemberRepository repository;

        public MemberService(IMemberRepository repository)
        {
            this.repository = repository;
        }

        public async Task<IEnumerable<Member>> GetAllAsync()
        {
            return await repository.GetAllAsync();
        }

        public async Task<Member?> GetByIdAsync(int id)
        {
            return await repository.GetByIdAsync(id);
        }

        public async Task AddAsync(MemberDto dto)
        {
            Member member = new Member
            {
                FullName = dto.FullName,
                Email = dto.Email,
                Phone = dto.Phone,
                Address = dto.Address,
                MembershipDate = dto.MembershipDate,
                IsActive = dto.IsActive
            };

            await repository.AddAsync(member);
            await repository.SaveAsync();
        }

        public async Task UpdateAsync(int id, MemberDto dto)
        {
            var member = await repository.GetByIdAsync(id);

            if (member == null)
                return;

            member.FullName = dto.FullName;
            member.Email = dto.Email;
            member.Phone = dto.Phone;
            member.Address = dto.Address;
            member.MembershipDate = dto.MembershipDate;
            member.IsActive = dto.IsActive;

            await repository.UpdateAsync(member);
            await repository.SaveAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var member = await repository.GetByIdAsync(id);

            if (member == null)
                return;

            await repository.DeleteAsync(member);
            await repository.SaveAsync();
        }
    }
}