"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = __importDefault(require("http"));
const routes_1 = __importDefault(require("./src/routes/routes"));
const cors_1 = __importDefault(require("cors"));
const database_1 = require("./src/util/database");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use((request, response, next) => {
    response.header(["Content-type", "application/json"]);
    next();
});
app.use("/task", routes_1.default);
(0, database_1.dbConnection)().then(connect => {
    console.log("connecd !1");
    http_1.default.createServer(app).listen(4000);
}).catch(error => {
    console.log(error);
});
