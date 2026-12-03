import express, { NextFunction, Request, Response } from 'express';
import http from 'http';
import router, {} from "./src/routes/routes";
import cors from "cors";

import {dbConnection} from "./src/util/database";

const app = express();
app.use(cors({
  origin: ['http://localhost:4200'],
  methods: ['POST'],
}));
app.use(express.json());
app.use(express.urlencoded({extended: true}))

app.use((request: Request, response: Response, next: NextFunction) => {
    response.header(["Content-type", "application/json"]);
    next();
}) 

app.use("/task", router);

dbConnection().then(connect => {    
    http.createServer(app).listen(4000);
}).catch(error => {
    console.log(error);
})