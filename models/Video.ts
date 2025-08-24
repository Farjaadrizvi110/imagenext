import mongoose,{Schema,model,models} from 'mongoose';

export const VIDEO_DIMENSION = {
    width: 1920,
    height: 1080,
    aspectRatio: 1920 / 1080,
} as const;

export interface IVideo {
    title: string;
    description: string;
    videoUrl: string;
    thumbnailUrl: string;
    duration: number;
    views: number;
    _id?: mongoose.Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;
    control?: boolean;
    transform?: {
        width: number;
        height: number;
        aspectRatio: number;
    }
}
const videoSchema = new Schema<IVideo>(
    {
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        videoUrl: {
            type: String,
            required: true,
        },
        thumbnailUrl: {
            type: String,
            required: true,
        },
        duration: {
            type: Number,
            required: true,
        },
        views: {
            type: Number,
            required: true,
        },
        control: {
            type: Boolean,
            required: true,
        },
        transform: {
            width: {
                type: Number,
                required: true,
            },
            height: {
                type: Number,
                required: true,
                default : VIDEO_DIMENSION.height,
            },
            aspectRatio: {
                type: Number,
                required: true,
                default : VIDEO_DIMENSION.width,
                quality: {
                    type: Number,
                    min : 1,
                    max : 100,
                }
            },
        }
    },
    {
        timestamps: true,
    }
)

const Video = models?.Video || model<IVideo>("Video", videoSchema);

export default Video;





