import { Request, Response, NextFunction,  } from "express";

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    try {

        let error = { ...err };

        //Mongoose bad ObjectId
        if (err.name === "CastError") {
            const message = "Resource not found";
            error = new Error(message);
            error.status = 404;
        }

        //Mongoose duplicate key
        if (err.code === 11000) {
            const message = "Duplicate field value entered";
            error = new Error(message);
            error.status = 400;
        }

        if (error) {
            return res.status(error.status || 500).json({ success: false, error: error.message || "Internal server error" });
        }
    }  catch(error) {
        next(error);
    }
}

