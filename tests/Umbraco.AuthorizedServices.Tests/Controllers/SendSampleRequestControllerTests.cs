using System.Net;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using Umbraco.AuthorizedServices.Api.Management.Controllers.Service;
using Umbraco.AuthorizedServices.Configuration;
using Umbraco.AuthorizedServices.Exceptions;
using Umbraco.AuthorizedServices.Models;
using Umbraco.AuthorizedServices.Services;
using Umbraco.Cms.Core;

namespace Umbraco.AuthorizedServices.Tests.Controllers;

internal class SendSampleRequestControllerTests
{
    private const string ServiceAlias = "testService";

    private Mock<IAuthorizedServiceCaller> _callerMock = null!;
    private Mock<IOptionsMonitor<ServiceDetail>> _optionsMock = null!;

    [SetUp]
    public void SetUp()
    {
        _callerMock = new Mock<IAuthorizedServiceCaller>();
        _optionsMock = new Mock<IOptionsMonitor<ServiceDetail>>();
        _optionsMock.Setup(x => x.Get(ServiceAlias)).Returns(new ServiceDetail { Alias = ServiceAlias, SampleRequest = "/me" });
    }

    [TestCase(HttpStatusCode.BadRequest)]
    [TestCase(HttpStatusCode.Unauthorized)]
    [TestCase(HttpStatusCode.Forbidden)]
    [TestCase(HttpStatusCode.NotFound)]
    public async Task SendSampleRequest_WithUpstreamHttpError_ReturnsBadGatewayProblemDetailsCarryingProviderReason(HttpStatusCode upstream)
    {
        // Arrange
        SetupFailure(new AuthorizedServiceHttpException("failed", upstream, "Provider Reason", "provider content"));

        // Act
        ObjectResult result = await CreateController().SendSampleRequest(ServiceAlias) as ObjectResult ?? throw new AssertionException("Expected an ObjectResult");

        // Assert
        result.StatusCode.Should().Be(StatusCodes.Status502BadGateway);
        ProblemDetails problem = result.Value.Should().BeOfType<ProblemDetails>().Subject;
        problem.Status.Should().Be(StatusCodes.Status502BadGateway);
        problem.Title.Should().Be("The sample request failed");
        problem.Detail.Should().Be("Provider Reason: provider content");
        problem.Extensions["upstreamStatus"].Should().Be((int)upstream);
    }

    [Test]
    public async Task SendSampleRequest_WithServiceException_ReturnsInternalServerErrorProblemDetails()
    {
        // Arrange
        SetupFailure(new AuthorizedServiceException("no token available"));

        // Act
        ObjectResult result = await CreateController().SendSampleRequest(ServiceAlias) as ObjectResult ?? throw new AssertionException("Expected an ObjectResult");

        // Assert
        result.StatusCode.Should().Be(StatusCodes.Status500InternalServerError);
        ProblemDetails problem = result.Value.Should().BeOfType<ProblemDetails>().Subject;
        problem.Title.Should().Be("The sample request failed");
        problem.Detail.Should().Be("no token available");
    }

    [Test]
    public async Task SendSampleRequest_WithUnknownFailure_ReturnsInternalServerErrorProblemDetails()
    {
        // Arrange
        _callerMock
            .Setup(x => x.SendRequestRawAsync(ServiceAlias, "/me", HttpMethod.Get))
            .ReturnsAsync(Attempt<AuthorizedServiceResponse<string>>.Fail());

        // Act
        ObjectResult result = await CreateController().SendSampleRequest(ServiceAlias) as ObjectResult ?? throw new AssertionException("Expected an ObjectResult");

        // Assert
        result.StatusCode.Should().Be(StatusCodes.Status500InternalServerError);
        result.Value.Should().BeOfType<ProblemDetails>().Which.Title.Should().Be("The sample request failed");
    }

    private void SetupFailure(Exception exception) =>
        _callerMock
            .Setup(x => x.SendRequestRawAsync(ServiceAlias, "/me", HttpMethod.Get))
            .ReturnsAsync(Attempt<AuthorizedServiceResponse<string>>.Fail(exception));

    private SendSampleRequestController CreateController() => new(_optionsMock.Object, _callerMock.Object);
}
