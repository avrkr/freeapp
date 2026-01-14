import mongoose, { Schema, Document } from 'mongoose';

export interface IVideo extends Document {
    title: string;
    description: string;
    videoUrl: string;
    owner: mongoose.Types.ObjectId;
    isPublic: boolean;
    size: number;
    mimeType: string;
    createdAt: Date;
}

const VideoSchema: Schema = new Schema({
    title: { type: String, required: true },
    description: { type: String },
    videoUrl: { type: String, required: true },
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    isPublic: { type: Boolean, default: true },
    size: { type: Number, required: true },
    mimeType: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Video || mongoose.model<IVideo>('Video', VideoSchema);
