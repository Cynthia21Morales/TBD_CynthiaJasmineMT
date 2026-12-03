
using Dapper;
using Npgsql;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

var app = builder.Build();

// Consultar todas las personas
app.MapGet("/personas", async () =>
{
    await using var connection = new NpgsqlConnection(connectionString);

    var personas = await connection.QueryAsync<Persona>(
        "SELECT id, nombre, apellidos, telefono, correo, direccion FROM personas ORDER BY id"
    );

    return Results.Ok(personas);
});

// Consultar una persona por ID
app.MapGet("/personas/{id:int}", async (int id) =>
{
    await using var connection = new NpgsqlConnection(connectionString);

    var persona = await connection.QuerySingleOrDefaultAsync<Persona>(
        "SELECT id, nombre, apellidos, telefono, correo, direccion FROM personas WHERE id = @Id",
        new { Id = id }
    );

    return persona is null ? Results.NotFound() : Results.Ok(persona);
});

// Agregar una persona
app.MapPost("/personas", async (PersonaRequest datos) =>
{
    await using var connection = new NpgsqlConnection(connectionString);

    var persona = await connection.QuerySingleAsync<Persona>(
        """
        INSERT INTO personas (nombre, apellidos, telefono, correo, direccion)
        VALUES (@Nombre, @Apellidos, @Telefono, @Correo, @Direccion)
        RETURNING id, nombre, apellidos, telefono, correo, direccion
        """,
        datos
    );

    return Results.Created($"/personas/{persona.Id}", persona);
});

// Actualizar una persona
app.MapPut("/personas/{id:int}", async (int id, PersonaRequest datos) =>
{
    await using var connection = new NpgsqlConnection(connectionString);

    var persona = await connection.QuerySingleOrDefaultAsync<Persona>(
        """
        UPDATE personas
        SET nombre = @Nombre,
            apellidos = @Apellidos,
            telefono = @Telefono,
            correo = @Correo,
            direccion = @Direccion
        WHERE id = @Id
        RETURNING id, nombre, apellidos, telefono, correo, direccion
        """,
        new
        {
            datos.Nombre,
            datos.Apellidos,
            datos.Telefono,
            datos.Correo,
            datos.Direccion,
            Id = id
        }
    );

    return persona is null ? Results.NotFound() : Results.Ok(persona);
});

// Eliminar una persona
app.MapDelete("/personas/{id:int}", async (int id) =>
{
    await using var connection = new NpgsqlConnection(connectionString);

    var filas = await connection.ExecuteAsync(
        "DELETE FROM personas WHERE id = @Id",
        new { Id = id }
    );

    return filas == 0 ? Results.NotFound() : Results.Ok("Persona eliminada correctamente");
});

// Ruta principal
app.MapGet("/", () => "API Minimal Dapper funcionando correctamente");

app.Run();

public record Persona(
    int Id,
    string Nombre,
    string Apellidos,
    string Telefono,
    string Correo,
    string Direccion
);

public record PersonaRequest(
    string Nombre,
    string Apellidos,
    string Telefono,
    string Correo,
    string Direccion
);
