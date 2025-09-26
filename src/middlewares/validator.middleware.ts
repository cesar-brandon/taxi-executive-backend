import { Request, Response, NextFunction } from "express";
import { ZodError, ZodSchema } from "zod";

export const validateSchema =
  (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      const zodError = error as ZodError;
      console.log(zodError.issues);
      res.status(400).json({
        message: zodError.issues.map((err: any) => {
          return "~" + err.path.join(".") + "~ " + err.message;
        }),
      });
    }
  };
