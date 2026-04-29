import express from "express";
import {
  getProperties,
  getProperty,
  createProperty
} from "../controllers/propertyController.js";

const propertyRouter = express.Router();

// ✅ GET + POST
propertyRouter
  .route("/")
  .get(getProperties)
  .post(createProperty);

// ✅ GET SINGLE
propertyRouter
  .route("/:id")
  .get(getProperty);

export { propertyRouter };