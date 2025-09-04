import { addNewProduct } from "../controllers/controllers.js";

const routes = (app) => {
  app.route('/products')
    .post(addNewProduct)
    .get(getProducts)

  app.route('/products/:productName')
    .get(getProductByName)
    .put(updateProduct)
    .delete(deleteProduct)
}

export default routes;