"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleRollbackCommit = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const handleRollbackCommit = async (callback) => {
    const session = await mongoose_1.default.startSession();
    try {
        session.startTransaction();
        callback(session);
        console.log("called 1");
        await session.commitTransaction();
    }
    catch (e) {
        await session.abortTransaction();
        throw "db error";
    }
    finally {
        session.endSession();
    }
};
exports.handleRollbackCommit = handleRollbackCommit;
