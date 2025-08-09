import { Request, Response, NextFunction } from "express"
import { z } from "Zod"
import { knex } from "@/database/knex"
import { AppError } from "@/utils/AppError"

class TablesController {
    async index(request: Request, response: Response, next: NextFunction) {
        try {
            const tables = await knex<TableRepository>("tables")
                .select()
                .orderBy("table_number")

            return response.json(tables)

        } catch (error) {
            next(error)
        }
    }



}

export { TablesController }