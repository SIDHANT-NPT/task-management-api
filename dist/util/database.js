"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.dbConnection = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const dbConnection = () => {
    return mongoose_1.default.connect("mongodb+srv://nodejs:db@cluster0.xgrdo1p.mongodb.net/taskboard_db");
};
exports.dbConnection = dbConnection;
