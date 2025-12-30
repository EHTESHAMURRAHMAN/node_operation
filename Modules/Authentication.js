import express from "express";
import userData from "../Model/User.js";
import {
    sendResponse,
    STATUS_CODE,
    STATUS_TEXT
} from "../Utils/response.js";

const router = express.Router();
router.post("/signup", async (req, res) => {
    try {
        const { email } = req.body;

        const existingUser = await userData.findOne({ email });
        if (existingUser) {
            return sendResponse(
                res,
                STATUS_CODE.CONFLICT,
                STATUS_TEXT.FAILED,
                "Email already exists"
            );
        }

        const user = new User(req.body);
        await user.save();

        return sendResponse(
            res,
            STATUS_CODE.OK,
            STATUS_TEXT.SUCCESS,
            "Signup successful"
        );

    } catch (e) {
        return sendResponse(
            res,
            STATUS_CODE.SERVER_ERROR,
            STATUS_TEXT.FAILED,
            e.message
        );
    }
});

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userData.findOne({ email });
        if (!user) {
            return sendResponse(
                res,
                STATUS_CODE.NOT_FOUND,
                STATUS_TEXT.SUCCESS,
                "User not found"
            );

        }
        console.log(typeof user.password, user.password);
        console.log(typeof password, password);

        if (String(user.password).trim() !== password) {
            return sendResponse(
                res,
                STATUS_CODE.UNAUTHORIZED,
                STATUS_TEXT.FAILED,
                "Wrong password"

            );

        }

        return sendResponse(
            res,
            STATUS_CODE.OK,
            STATUS_TEXT.SUCCESS,
            "Login successful",
            user

        );

    } catch (e) {
        return sendResponse(
            res,
            STATUS_CODE.BAD_REQUEST,
            STATUS_TEXT.FAILED,
            e.message
        );

    }
});



router.get("/getprofile/:id", async (request, response) => {
    try {
        const userID = request.params.id;

        const user = await userData.findById(git init);
        if (!user) {
            return sendResponse(response, STATUS_CODE.NOT_FOUND, STATUS_TEXT.FAILED, 'User not found');

        }

        return sendResponse(response, STATUS_CODE.OK, STATUS_TEXT.SUCCESS, 'Data Fetched', user);


    } catch (e) {
        return sendResponse(response, STATUS_CODE.BAD_REQUEST, STATUS_TEXT.FAILED, e.message);
    }
});



router.get("/allusers", async (request, response) => {
    try {
        const users = await userData.find();

        return sendResponse(request, STATUS_CODE.OK, STATUS_TEXT.SUCCESS, 'Data fetched successfully')
    } catch (e) {

        return sendResponse(response, STATUS_CODE.BAD_REQUEST, STATUS_TEXT.FAILED, e.message)
    }
});



export default router;
