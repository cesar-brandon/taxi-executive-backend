"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateSchema = void 0;
const validateSchema = (schema) => (req, res, next) => {
    try {
        schema.parse(req.body);
        next();
    }
    catch (error) {
        const zodError = error;
        console.log(zodError.issues);
        res.status(400).json({
            message: zodError.issues.map((err) => {
                return "~" + err.path.join(".") + "~ " + err.message;
            }),
        });
    }
};
exports.validateSchema = validateSchema;
