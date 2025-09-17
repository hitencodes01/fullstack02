import mongoose from "mongoose";

const noteSchema = mongoose.Schema({
  text: String,
  category: {
    type: String,
  },
});

const Note = mongoose.model("Note", noteSchema);
export default Note;
