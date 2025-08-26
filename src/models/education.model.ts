const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        coverImage: { type: String, required: true },
        description: { type: String, required: true },
        more: { type: String, required: true },
        youtubeLinks: { type: String },
        country: { type: String, required: true, default: 'Rwanda' },
        district: { type: String, required: true },
        year: { type: Number, required: true }
    },
    { timestamps: true }
);

const EducationModel = mongoose.model('Education', educationSchema);
export default EducationModel;
