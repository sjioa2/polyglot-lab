using System.Text.Json;
using Sjioa2.TaskFlow.Api.Contracts.Users;

namespace Sjioa2.TaskFlow.IntegrationTests;

public sealed class UserRequestContractTests
{
    private static readonly JsonSerializerOptions WebJsonOptions =
        new(JsonSerializerDefaults.Web);

    [Theory]
    [InlineData("{\"emailEnabled\":true}")]
    [InlineData("{\"pushEnabled\":false}")]
    [InlineData("{}")]
    public void NotificationSettingsRequestRejectsOmittedFlags(string json)
    {
        Assert.Throws<JsonException>(
            () => JsonSerializer.Deserialize<NotificationSettingsRequest>(json, WebJsonOptions));
    }

    [Fact]
    public void NotificationSettingsRequestAcceptsExplicitFalse()
    {
        var request = JsonSerializer.Deserialize<NotificationSettingsRequest>(
            "{\"emailEnabled\":true,\"pushEnabled\":false}",
            WebJsonOptions);

        Assert.NotNull(request);
        Assert.True(request.EmailEnabled);
        Assert.False(request.PushEnabled);
    }
}
