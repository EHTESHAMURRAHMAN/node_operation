import express from "express";
import khataBook from "../Model/khata_model.js";
import {
    sendResponse,
    STATUS_CODE,
    STATUS_TEXT
} from "../Utils/response.js";

const router = express.Router();

router.post("/add_khata", async (req, res) => {
    try {
        const khata = new khataBook(req.body);
        await khata.save();

        return sendResponse(
            res,
            STATUS_CODE.OK,
            STATUS_TEXT.SUCCESS,
            "Data added successfully",
            khata
        );

    } catch (e) {
        return sendResponse(res, STATUS_CODE.BAD_REQUEST, STATUS_TEXT.FAILED, e.message);
    }
});

router.get("/get_khata/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const khataList = await khataBook.findById(id);

        return sendResponse(
            res,
            STATUS_CODE.OK,
            STATUS_TEXT.SUCCESS,
            khataList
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


router.delete("/delete_khata/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await khataBook.findByIdAndDelete(id);

        if (!deleted) {
            return sendResponse(
                res,
                STATUS_CODE.NOT_FOUND,
                STATUS_TEXT.FAILED,
                "Khata entry not found"
            );
        }

        return sendResponse(
            res,
            STATUS_CODE.OK,
            STATUS_TEXT.SUCCESS,
            "Khata entry deleted successfully"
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



router.put("/update_khata/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const updatedKhata = await khataBook.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        if (!updatedKhata) {
            return sendResponse(
                res,
                STATUS_CODE.NOT_FOUND,
                STATUS_TEXT.FAILED,
                "Khata entry not found"
            );
        }

        return sendResponse(
            res,
            STATUS_CODE.OK,
            STATUS_TEXT.SUCCESS,
            "Khata entry updated successfully",
            updatedKhata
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
export default router;
