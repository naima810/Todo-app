import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  content: { type: String },
  completed: { type: Boolean, default: false },
  date: { type: Date, default: Date.now },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
});
noteSchema.set("toJSON", {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
  },
});
const Note = mongoose.model("Note", noteSchema);
export default Note;
