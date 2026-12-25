using Microsoft.AspNetCore.Mvc;

namespace ProEvents.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EventosController : ControllerBase
{
    private readonly ILogger<EventosController> _logger;
    public EventosController(ILogger<EventosController> logger)
    {
        _logger = logger;
    }


    [HttpGet]
    public ActionResult<IEnumerable<string>> Get()
    {
        List<string> list = new List<string>
        {
            "Evento 1",
            "Evento 2",
            "Evento 3"
        };
        return Ok(list);
    }
}
