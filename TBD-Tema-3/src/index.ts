
import { Elysia } from "elysia";
import prisma from "./lib/prisma";

const app = new Elysia()

    // Ruta principal
    .get("/", () => "API de personas funcionando")

    // Consultar todas las personas
    .get("/personas", async () => {
        return await prisma.persona.findMany();
    })

    // Consultar una persona por ID
    .get("/personas/:id", async ({ params }) => {
        return await prisma.persona.findUnique({
            where: {
                id: Number(params.id)
            }
        });
    })

    // Registrar una persona
    .post("/personas", async ({ body }) => {
        return await prisma.persona.create({
            data: body as any
        });
    })

    // Actualizar una persona
    .put("/personas/:id", async ({ params, body }) => {
        return await prisma.persona.update({
            where: {
                id: Number(params.id)
            },
            data: body as any
        });
    })

    // Eliminar una persona
    .delete("/personas/:id", async ({ params }) => {
        return await prisma.persona.delete({
            where: {
                id: Number(params.id)
            }
        });
    })

    // Iniciar servidor
    .listen(3000);

console.log(`Servidor ejecutándose en el puerto ${app.server?.port}`);
