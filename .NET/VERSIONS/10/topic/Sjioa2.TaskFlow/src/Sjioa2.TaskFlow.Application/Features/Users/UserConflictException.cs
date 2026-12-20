namespace Sjioa2.TaskFlow.Application.Features.Users;

public sealed class UserConflictException : Exception
{
    public UserConflictException()
        : base("A user with that email or username already exists.")
    {
    }
}
