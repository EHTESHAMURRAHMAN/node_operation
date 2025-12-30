import mongoose from "mongoose";

const KhataSchema = new mongoose.Schema(
    {
        productName: { type: String, required: true },
        sellingPrice: { type: Number, required: true },
        mrpPrice: { type: Number, required: true },
        description: { type: String, required: true },
        isPaid: { type: Boolean, required: true },
        paidTo: { type: String, required: true },
    },
    { timestamps: true }
);

const Khata = mongoose.model("KhataBook", KhataSchema);
export default Khata;
