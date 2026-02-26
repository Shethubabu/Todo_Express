import mongoose, { Schema, Model, model } from "mongoose";

export interface ITodo {
  _id: number;      
  title: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TodoSchema: Schema<ITodo> = new Schema(
  {
    _id: { type: Number, required: true },
    title: { type: String, required: true, trim: true },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true }
);



export default model<ITodo>("Todo", TodoSchema);