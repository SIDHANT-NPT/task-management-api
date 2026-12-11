import express, { NextFunction, Request, Response } from 'express';
import http from 'http';
import router, {} from "./src/routes/routes";
import authRoute from "./src/routes/auth"
import cors from "cors";

import {dbConnection} from "./src/util/database";
import healthcareRouter from "./src/routes/helthcare";


const app = express();
app.use(cors({
  origin: '*',
  methods: ['POST'],
//   credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use((request: Request, response: Response, next: NextFunction) => {
    response.header(["Content-type", "application/json"]);
    next();
});

app.use(authRoute); 
app.use("/task", router);
app.use("/helthcare", healthcareRouter);

// handle all error middleware
app.use((error: unknown, request: Request, response: Response) => {    
    response.status(500).json({
        msg: "Something went wrong!!"
    });
});

dbConnection().then(connect => {    
    http.createServer(app).listen(5000);
}).catch(error => {
    console.log(error);
})