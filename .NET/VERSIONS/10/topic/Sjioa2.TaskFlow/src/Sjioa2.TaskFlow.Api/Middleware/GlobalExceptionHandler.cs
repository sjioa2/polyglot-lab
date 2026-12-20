using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Sjioa2.TaskFlow.Application.Features.Users;
using Sjioa2.TaskFlow.Domain.Exceptions;

namespace Sjioa2.TaskFlow.Api.Middleware;

public sealed class GlobalExceptionHandler : IExceptionHandler
{
    private readonly ILogger<GlobalExceptionHandler> _logger;

    public GlobalExceptionHandler(ILogger<GlobalExceptionHandler> logger)
    {
        _logger = logger;
    }

    public async ValueTask<bool> TryHandleAsync(
        HttpContext httpContext,
        Exception exception,
        CancellationToken cancellationToken)
    {
        var (statusCode, title, detail) = exception switch
        {
            UserConflictException => (
                StatusCodes.Status409Conflict,
                "User conflict",
                "A user with that email or username already exists."),
            DomainException => (
                StatusCodes.Status400BadRequest,
                "Invalid user data",
                exception.Message),
            ArgumentOutOfRangeException => (
                StatusCodes.Status400BadRequest,
                "Invalid request",
                "A request value is outside the allowed range."),
            _ => (
                StatusCodes.Status500InternalServerError,
                "An unexpected error occurred.",
                (string?)null)
        };

        var problem = new ProblemDetails
        {
            Status = statusCode,
            Title = title,
            Detail = detail,
            Instance = httpContext.Request.Path
        };

        if (statusCode == StatusCodes.Status500InternalServerError)
        {
            _logger.LogError(exception, "Unhandled exception while processing {Method} {Path}",
                httpContext.Request.Method, httpContext.Request.Path);
        }
        else
        {
            _logger.LogInformation("Handled API error {StatusCode} for {Method} {Path}",
                statusCode, httpContext.Request.Method, httpContext.Request.Path);
        }

        httpContext.Response.StatusCode = statusCode;
        httpContext.Response.ContentType = "application/problem+json";
        await httpContext.Response.WriteAsJsonAsync(problem, cancellationToken);
        return true;
    }
}
