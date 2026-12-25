# Criando o projeto

### 1) Passos iniciais DOS
```shell
md Back
md Front
cd Back
md 01-FrontEnd
md 02-Application
md 03-Domain
md 04-Data
cd 01-FrontEnd
dotnet new webapi --use-controllers -o ProEvents.API
cd .\ProEvents.API\
dotnet add package Microsoft.AspNetCore.OpenApi
dotnet add package Swashbuckle.AspNetCore.SwaggerUI
```


2) Ajustes em `launchSettings.json` (\Back\01-FrontEnd\ProEvents.API\Properties)
```json
{
  "$schema": "https://json.schemastore.org/launchsettings.json",
  "profiles": {
    "http": {
      "commandName": "Project",
      "dotnetRunMessages": true,
      "launchBrowser": true,
      "launchUrl": "swagger",
      "applicationUrl": "https://localhost:5001;http://localhost:5000",
      "environmentVariables": {
        "ASPNETCORE_ENVIRONMENT": "Development"
      }
    },
    "https": {
      "commandName": "Project",
      "dotnetRunMessages": true,
      "launchBrowser": true,
      "launchUrl": "swagger",
      "applicationUrl": "https://localhost:5001;http://localhost:5000",
      "environmentVariables": {
        "ASPNETCORE_ENVIRONMENT": "Development"
      }
    }
  }
}
```

3) Ajustes no Program.cs (\Back\01-FrontEnd\ProEvents.API\Program.cs)
```csharp
var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// Configuração do OpenAPI
builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    // Disponibiliza o documento OpenAPI
    app.MapOpenApi();

    // Habilita a interface do Swagger
    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint(
            "/openapi/v1.json",
            "ProEvents API v1"
        );
    });
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
```
4) Criando certificado de ambiente de desenvolvimento
```shell
dotnet dev-certs https --trust
```

5) Rodando aplicacao.
```shell
dotnet run 
```
