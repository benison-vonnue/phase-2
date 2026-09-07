import { Router } from "express";
import { AuthController } from "./auth.controller";
import { useAuth } from "../../middleware/auth.middleware";

export const authRoutes = Router();

authRoutes.post("/login", async (req, res) => {
  /* #swagger.requestBody = {
       "required": true,
       "content": {
         "application/json": {
           "schema": {
             "type": "object",
             "properties": {
               "email": { "type": "string" },
               "password": { "type": "string" }
             },
             "example": {
               "email": "benison@example.com",
               "password": "password"
             }
           }
         }
       }
  } */
  await AuthController.login(req, res);
});

authRoutes.get("/me", useAuth, AuthController.me);
