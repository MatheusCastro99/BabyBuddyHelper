using GuardianAngel.Core.Models.Baby;
using System.Collections.ObjectModel;

namespace GuardianAngel.Core.Interfaces.Baby
{
    public interface IBabyProfileService
    {
        ObservableCollection<BabyModel> BabyProfiles { get; }
        Task InitializeAsync();
        Task AddAsync(BabyModel babyProfile);
        Task RemoveAsync(Guid babyId);
        Task UpdateAsync(BabyModel babyProfile);
    }
}
