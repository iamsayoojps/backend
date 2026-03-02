import mongoose, { Schema, Document } from "mongoose";
import { IUser } from "./User";

export interface ILoginLog extends Document {
  userId: IUser["_id"];
  timestamp: Date;
  ip?: string;
}

const loginLogSchema = new Schema<ILoginLog>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true }, // ref: "User"
  timestamp: { type: Date, default: Date.now },
  ip: { type: String },
});

export default mongoose.model<ILoginLog>("LoginLog", loginLogSchema);
