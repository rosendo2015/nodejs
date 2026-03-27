import { knex } from "@/database/knex"
import { AppError } from "@/utils/AppError"
import { Request, Response, NextFunction } from "express"
import z from "zod"

class ProductsController {
    async index(request: Request, response: Response, next: NextFunction) {
        try {
            const querySchema = z.object({
                name: z.string().optional()
            })

            const { name } = querySchema.parse(request.query)

            const products = await knex<ProductRepository>("products")
                .select()
                .whereLike("name", `%${name ?? ""}%`)
                .orderBy("id")

            return response.json(products)
        } catch (error) {
            next(error)
        }
    }

    async create(request: Request, response: Response, next: NextFunction) {
        try {
            const bodySchema = z.object({
                name: z.string().trim().min(6),
                price: z.number().gt(0)
            })

            const { name, price } = bodySchema.parse(request.body)

            await knex<ProductRepository>("products").insert({ name, price })

            return response.status(201).json({ message: "Produto criado com sucesso" })
        } catch (error) {
            next(error)
        }
    }

    async show(request: Request, response: Response, next: NextFunction) {
        try {
            // valida os parâmetros da rota
            const paramsSchema = z.object({
                id: z.coerce.number().positive()
            })

            const { id } = paramsSchema.parse(request.params)

            // consulta usando o campo correto
            const product = await knex<ProductRepository>("products")
                .where({ id })
                .first()

            if (!product) {
                throw new AppError("Produto não encontrado", 404)
            }

            return response.json(product)
        } catch (error) {
            next(error)
        }
    }


    async update(request: Request, response: Response, next: NextFunction) {
        try {
            const paramsSchema = z.object({
                id: z.coerce.number().int().positive()
            })

            const bodySchema = z.object({
                name: z.string().trim().min(6).optional(),
                price: z.number().gt(0).optional()
            }).refine(data => Object.keys(data).length > 0, {
                message: "É necessário informar ao menos um campo para atualizar"
            })

            const { id } = paramsSchema.parse(request.params)
            const data = bodySchema.parse(request.body)

            const updated = await knex<ProductRepository>("products")
                .where({ id })
                .update({
                    ...data,
                    updated_at: knex.fn.now()
                })

            if (!updated) {
                throw new AppError("Produto não encontrado", 404)
            }

            return response.json({ message: "Produto atualizado com sucesso" })
        } catch (error) {
            next(error)
        }
    }

    async delete(request: Request, response: Response, next: NextFunction) {
        try {
            const paramsSchema = z.object({
                id: z.coerce.number().int().positive()
            })

            const { id } = paramsSchema.parse(request.params)

            const deleted = await knex<ProductRepository>("products")
                .where({ id })
                .delete()

            if (!deleted) {
                throw new AppError("Produto não encontrado", 404)
            }

            return response.json({ message: "Produto removido com sucesso" })
        } catch (error) {
            next(error)
        }
    }
}

export { ProductsController }