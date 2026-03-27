import { ProductsController } from "@/controllers/products-controllers"
import { Router } from "express"

const productsRoutes = Router()
const productsController = new ProductsController()

productsRoutes.get("/", productsController.index)
productsRoutes.post("/", productsController.create)
productsRoutes.patch("/:id", productsController.update)
productsRoutes.get("/:id", productsController.show)
productsRoutes.delete("/:id", productsController.delete)

export {productsRoutes}