import { z } from "zod"

const StockSchema = z.object(
    {
        category: z.string(),
        price: z.string(),
        stocked: z.boolean(),
        name: z.string()
    }
)
export type StockType = z.infer<typeof StockSchema>