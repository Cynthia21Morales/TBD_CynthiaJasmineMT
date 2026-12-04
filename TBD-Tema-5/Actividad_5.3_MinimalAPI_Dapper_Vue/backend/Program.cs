
using Dapper;
using Microsoft.Data.Sqlite;

var builder = WebApplication.CreateBuilder(args);

builder.WebHost.UseUrls("http://localhost:5080");

builder.Services.AddCors(o =>
    o.AddPolicy("Vue", p =>
        p.WithOrigins("http://localhost:5173")
         .AllowAnyHeader()
         .AllowAnyMethod()));

var app = builder.Build();

app.UseCors("Vue");

var dbPath = Path.Combine(AppContext.BaseDirectory, "productos.db");
var cs = $"Data Source={dbPath}";

// Crear base de datos y tabla
await using (var db = new SqliteConnection(cs))
{
    await db.OpenAsync();

    await db.ExecuteAsync("""
        CREATE TABLE IF NOT EXISTS Productos(
            Id INTEGER PRIMARY KEY AUTOINCREMENT,
            Nombre TEXT NOT NULL,
            Descripcion TEXT NOT NULL DEFAULT '',
            Precio REAL NOT NULL,
            Stock INTEGER NOT NULL
        );
        """);

    var count = await db.ExecuteScalarAsync<int>(
        "SELECT COUNT(*) FROM Productos");

    if (count == 0)
    {
        await db.ExecuteAsync("""
            INSERT INTO Productos(Nombre,Descripcion,Precio,Stock)
            VALUES
            ('Teclado','Teclado USB',250,15),
            ('Mouse','Mouse óptico',150,20),
            ('Monitor','Monitor 24 pulgadas',2800,5);
            """);
    }
}

// Ruta principal
app.MapGet("/", () =>
    Results.Ok(new
    {
        mensaje = "API Minimal funcionando con Dapper y SQLite"
    }));

// CONSULTAR TODOS LOS PRODUCTOS
app.MapGet("/api/productos", async () =>
{
    await using var db = new SqliteConnection(cs);

    var productos = await db.QueryAsync("""
        SELECT
            Id AS id,
            Nombre AS nombre,
            Descripcion AS descripcion,
            Precio AS precio,
            Stock AS stock
        FROM Productos
        ORDER BY Id DESC
        """);

    return Results.Ok(productos);
});

// CONSULTAR PRODUCTO POR ID
app.MapGet("/api/productos/{id:int}", async (int id) =>
{
    await using var db = new SqliteConnection(cs);

    var p = await db.QuerySingleOrDefaultAsync("""
        SELECT
            Id AS id,
            Nombre AS nombre,
            Descripcion AS descripcion,
            Precio AS precio,
            Stock AS stock
        FROM Productos
        WHERE Id = @id
        """, new { id });

    return p is null
        ? Results.NotFound(new { mensaje = "Producto no encontrado" })
        : Results.Ok(p);
});

// REGISTRAR PRODUCTO
app.MapPost("/api/productos", async (Producto p) =>
{
    var error = Validar(p);

    if (error != null)
        return Results.BadRequest(new { mensaje = error });

    await using var db = new SqliteConnection(cs);

    var id = await db.ExecuteScalarAsync<long>(
        """
        INSERT INTO Productos(Nombre,Descripcion,Precio,Stock)
        VALUES(@Nombre,@Descripcion,@Precio,@Stock);
        SELECT last_insert_rowid();
        """, p);

    return Results.Created($"/api/productos/{id}",
        new { id, p.Nombre, p.Descripcion, p.Precio, p.Stock });
});

// ACTUALIZAR PRODUCTO
app.MapPut("/api/productos/{id:int}", async (int id, Producto p) =>
{
    var error = Validar(p);

    if (error != null)
        return Results.BadRequest(new { mensaje = error });

    await using var db = new SqliteConnection(cs);

    var n = await db.ExecuteAsync(
        """
        UPDATE Productos
        SET Nombre=@Nombre,
            Descripcion=@Descripcion,
            Precio=@Precio,
            Stock=@Stock
        WHERE Id=@id
        """,
        new { p.Nombre, p.Descripcion, p.Precio, p.Stock, id });

    return n == 0
        ? Results.NotFound(new { mensaje = "Producto no encontrado" })
        : Results.Ok(new { id, p.Nombre, p.Descripcion, p.Precio, p.Stock });
});

// ELIMINAR PRODUCTO
app.MapDelete("/api/productos/{id:int}", async (int id) =>
{
    await using var db = new SqliteConnection(cs);

    var n = await db.ExecuteAsync(
        "DELETE FROM Productos WHERE Id=@id", new { id });

    return n == 0
        ? Results.NotFound(new { mensaje = "Producto no encontrado" })
        : Results.Ok(new { mensaje = "Producto eliminado" });
});

app.Run();

// VALIDAR DATOS
static string? Validar(Producto p)
{
    if (string.IsNullOrWhiteSpace(p.Nombre))
        return "El nombre es obligatorio.";

    if (p.Precio < 0 || p.Stock < 0)
        return "Precio y stock deben ser valores positivos.";

    return null;
}

// MODELO PRODUCTO
public record Producto(
    string Nombre,
    string Descripcion,
    decimal Precio,
    int Stock);
