using Microsoft.AspNetCore.Identity;
using IAppPasswordHasher = Sjioa2.TaskFlow.Application.Common.Interfaces.IPasswordHasher;

namespace Sjioa2.TaskFlow.Infrastructure.Services;

public sealed class IdentityPasswordHasher : IAppPasswordHasher
{
    private static readonly object HashUser = new();
    private readonly PasswordHasher<object> _hasher = new();

    public string Hash(string password)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(password);
        return _hasher.HashPassword(HashUser, password);
    }

    public bool Verify(string password, string passwordHash)
    {
        if (string.IsNullOrEmpty(password) || string.IsNullOrEmpty(passwordHash))
        {
            return false;
        }

        return _hasher.VerifyHashedPassword(HashUser, passwordHash, password)
            is PasswordVerificationResult.Success or PasswordVerificationResult.SuccessRehashNeeded;
    }
}
