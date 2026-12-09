using Asp.Versioning;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using Umbraco.AuthorizedServices.Configuration;
using Umbraco.AuthorizedServices.Exceptions;
using Umbraco.AuthorizedServices.Models;
using Umbraco.AuthorizedServices.Services;
using Umbraco.Cms.Api.Common.Builders;
using Umbraco.Cms.Core;

namespace Umbraco.AuthorizedServices.Api.Management.Controllers.Service
{
    [ApiVersion("1.0")]
    [ApiExplorerSettings(GroupName = Constants.ManagementApi.ServiceGroupName)]
    public class SendSampleRequestController : AuthorizedServiceControllerBase
    {
        private const string SampleRequestFailedTitle = "The sample request failed";

        private readonly IAuthorizedServiceCaller _authorizedServiceCaller;

        public SendSampleRequestController(
            IOptionsMonitor<ServiceDetail> serviceDetailOptions,
            IAuthorizedServiceCaller authorizedServiceCaller)
            : base(serviceDetailOptions)
        {
            _authorizedServiceCaller = authorizedServiceCaller;
        }

        [HttpGet("{alias}/sample-request")]
        [ProducesResponseType(typeof(string), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status502BadGateway)]
        [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> SendSampleRequest(string alias)
        {
            ServiceDetail serviceDetail = ServiceDetailOptions.Get(alias);

            Attempt<AuthorizedServiceResponse<string>> responseAttempt = await _authorizedServiceCaller.SendRequestRawAsync(alias, serviceDetail.SampleRequest ?? string.Empty, HttpMethod.Get);
            if (responseAttempt.Success && responseAttempt.Result is not null)
            {
                return Ok(responseAttempt.Result);
            }

            if (responseAttempt.Exception is AuthorizedServiceHttpException authorizedServiceHttpException)
            {
                // The provider's status is never passed through: the backoffice client reads a 401 as an
                // expired login and a 403 as a missing permission. 502 is not intercepted by the client
                // and says what happened. The provider's own status stays in the extensions.
                var upstreamStatus = (int)authorizedServiceHttpException.StatusCode;
                ProblemDetails problemDetails = new ProblemDetailsBuilder()
                    .WithTitle(SampleRequestFailedTitle)
                    .WithDetail($"{authorizedServiceHttpException.Reason}: {authorizedServiceHttpException.Content}")
                    .WithExtension("upstreamStatus", upstreamStatus)
                    .Build();
                return ProblemResult(problemDetails, StatusCodes.Status502BadGateway);
            }

            string detail = responseAttempt.Exception is AuthorizedServiceException authorizedServiceException
                ? authorizedServiceException.Message
                : "Could not complete the sample request due to an unexpected error";

            return ProblemResult(
                new ProblemDetailsBuilder().WithTitle(SampleRequestFailedTitle).WithDetail(detail).Build(),
                StatusCodes.Status500InternalServerError);
        }

        private static ObjectResult ProblemResult(ProblemDetails problemDetails, int statusCode)
        {
            problemDetails.Status = statusCode;
            return new ObjectResult(problemDetails) { StatusCode = statusCode };
        }
    }
}
