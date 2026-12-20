using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Sjioa2.TaskFlow.Api.Contracts.Users;
using Sjioa2.TaskFlow.Application.Features.Users;
using Sjioa2.TaskFlow.Application.Features.Users.DTOs;
using Sjioa2.TaskFlow.Domain.ValueObjects;
using Sjioa2.TaskFlow.Api.Security;

namespace Sjioa2.TaskFlow.Api.Controllers;

/// <summary>Creates and manages TaskFlow user accounts.</summary>
[ApiController]
[Route("api/users")]
[Authorize(Policy = AuthorizationPolicies.UserManagement)]
public sealed class UsersController : ControllerBase
{
    private readonly IUserService _userService;

    public UsersController(IUserService userService)
    {
        _userService = userService;
    }

    /// <summary>Returns a bounded page of non-deleted users.</summary>
    [HttpGet]
    [ProducesResponseType(typeof(UserPageResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<UserPageResponse>> GetAll(
        [FromQuery, Range(1, int.MaxValue)] int page = 1,
        [FromQuery, Range(1, 100)] int pageSize = 20,
        CancellationToken cancellationToken = default)
    {
        var users = await _userService.GetAllAsync(page, pageSize, cancellationToken);
        return Ok(users);
    }

    /// <summary>Returns a non-deleted user by identifier.</summary>
    [HttpGet("{id:guid}")]
    [ProducesResponseType(typeof(UserResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<UserResponse>> GetById(
        Guid id,
        CancellationToken cancellationToken)
    {
        var user = await _userService.GetByIdAsync(id, cancellationToken);
        return user is null ? NotFound() : Ok(user);
    }

    /// <summary>Creates a user and returns its resource location.</summary>
    [HttpPost]
    [ProducesResponseType(typeof(UserResponse), StatusCodes.Status201Created)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status409Conflict)]
    public async Task<ActionResult<UserResponse>> Create(
        CreateUserRequest request,
        CancellationToken cancellationToken)
    {
        var command = new CreateUserCommand(
            request.Email,
            request.Username,
            request.Password,
            ToOptionalDomain(request.Preferences),
            ToOptionalDomain(request.NotificationSettings),
            ToOptionalDomain(request.Metadata));

        var user = await _userService.CreateAsync(command, cancellationToken);
        return CreatedAtAction(nameof(GetById), new { id = user.Id }, user);
    }

    /// <summary>Replaces editable profile fields for a user.</summary>
    [HttpPut("{id:guid}")]
    [ProducesResponseType(typeof(UserResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status409Conflict)]
    public async Task<ActionResult<UserResponse>> Update(
        Guid id,
        UpdateUserRequest request,
        CancellationToken cancellationToken)
    {
        var command = new UpdateUserCommand(
            request.Email,
            request.Username,
            ToDomain(request.Preferences),
            ToDomain(request.NotificationSettings),
            ToDomain(request.Metadata));

        var user = await _userService.UpdateAsync(id, command, cancellationToken);
        return user is null ? NotFound() : Ok(user);
    }

    /// <summary>Soft-deletes a user account.</summary>
    [HttpDelete("{id:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(Guid id, CancellationToken cancellationToken)
    {
        var deleted = await _userService.DeleteAsync(id, cancellationToken);
        return deleted ? NoContent() : NotFound();
    }

    private static UserPreferences ToDomain(UserPreferencesRequest request)
    {
        return new UserPreferences
        {
            TimeZone = request.TimeZone,
            Language = request.Language
        };
    }

    private static UserPreferences? ToOptionalDomain(UserPreferencesRequest? request)
    {
        return request is null
            ? null
            : ToDomain(request);
    }

    private static NotificationSettings ToDomain(NotificationSettingsRequest request)
    {
        return new NotificationSettings
        {
            EmailEnabled = request.EmailEnabled,
            PushEnabled = request.PushEnabled
        };
    }

    private static NotificationSettings? ToOptionalDomain(NotificationSettingsRequest? request)
    {
        return request is null
            ? null
            : ToDomain(request);
    }

    private static UserMetadata ToDomain(UserMetadataRequest request)
    {
        return new UserMetadata
        {
            ExternalId = request.ExternalId,
            Source = request.Source
        };
    }

    private static UserMetadata? ToOptionalDomain(UserMetadataRequest? request)
    {
        return request is null
            ? null
            : ToDomain(request);
    }
}
