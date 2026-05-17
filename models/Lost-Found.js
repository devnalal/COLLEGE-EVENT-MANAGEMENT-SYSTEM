import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
    name: { type: String, required: true },
    item_name: { type: String, required: true },
    item_description: { type: String, required: true },
    item_type: { type: String, required: true },
    item_quantity: { type: Number, required: true },
    event_name: { type: String, required: true },
    phone_no: { type: String, required: true }
});

export default mongoose.model("Item", itemSchema);