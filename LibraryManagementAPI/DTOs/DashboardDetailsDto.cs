namespace LibraryManagementAPI.DTOs
{
    public class DashboardDetailsDto
    {
        public DashboardDto Statistics { get; set; } = new();

        public List<RecentIssueDto> RecentIssues { get; set; } = new();

        public List<TopBookDto> TopBooks { get; set; } = new();

        public List<MemberDto> RecentMembers { get; set; } = new();
    }
}