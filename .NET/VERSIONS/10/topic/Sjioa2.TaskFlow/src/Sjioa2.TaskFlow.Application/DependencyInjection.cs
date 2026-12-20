using Microsoft.Extensions.DependencyInjection;
using Sjioa2.TaskFlow.Application.Features.Users;

namespace Sjioa2.TaskFlow.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddScoped<IUserService, UserService>();
        return services;
    }
}
