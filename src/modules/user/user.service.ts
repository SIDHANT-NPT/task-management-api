
import { Request, Response } from "express";
import bcrypt  from "bcrypt";
import crypto from "crypto";

import User from "./userAuth.model";
import { executeWithTransaction } from "../../util/error.handling";


export const login = async (request: Request, response: Response) => {
    const user: any = await User.findOne({user_email: request.body.user_email});
    let jsonResponse = {};
    const url = request.url;
    
    if (url === "/signIn") {
        if (user) {
            const password = await bcrypt.compare(request.body.password, user.password);
            if (password != null && password == true) {
                jsonResponse = user;
            } else {
                jsonResponse = {
                    msg: "Invalid password. Please try again.",
                    errorIcon: false
                }
            }

        } else {
            jsonResponse = {
                msg: "User not exists. Please Sign Up to continue",
                errorIcon: false
            }
        }
    } else {
        if (user) {
            jsonResponse = {
                msg: "User already exists. Please Sign In to continue",
                errorIcon: false
            }
        } else {
            createNewUser(request, response)
            return;
        }
    }

    return response.status(200).json(jsonResponse);
}


const createNewUser = (request: Request, response: Response): void => {
     crypto.randomBytes(32, async (error, buffer) => {
        if (error) return;
        const token = buffer.toString("hex");
        let req = {...request.body, token: token};
        req.password = await bcrypt.hash(req.password, 12);
        const saved = await new User(req).save();
        return response.status(200).json({
            msg: "User account created successfully. Please sign in to continue.",
            errorIcon: true
        })
    });
}