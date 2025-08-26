import EducationModel from '../models/education.model';

export async function createEducation(req, res) {
    const { coverImage, title, description, more, youtubeLinks, district, year } = req.body;

    if (!coverImage || !title || !description || !more || !district) {
        return res
            .status(400)
            .json({ message: 'coverImage, title, description, more, food, interracialMarriage, country, city, continent are required' });
    }

    try {
        const newEducation = new EducationModel({
            coverImage,
            title,
            description,
            more,
            youtubeLinks,
            district,
            year
        });

        await newEducation.save();
        return res.status(201).json({ message: 'Education created', newEducation });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export async function getEducations(req, res) {
    try {
        const educations = await EducationModel.find();
        return res.status(200).json(educations);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export async function getEducation(req, res) {
    const { id } = req.params;

    try {
        const education = await EducationModel.findById(id);
        return res.status(200).json(education);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export async function deleteEducation(req, res) {
    const { id } = req.params;

    try {
        await EducationModel.findByIdAndDelete(id);
        return res.status(200).json({ message: 'Education deleted' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export async function patchEducation(req, res) {
    const { id } = req.params;
    const { coverImage, title, description, more, youtubeLinks, district, year } = req.body;

    try {
        const education = await EducationModel.findById(id);
        if (!education) {
            return res.status(404).json({ message: 'Education not found' });
        }

        await EducationModel.findByIdAndUpdate(id, {
            coverImage: coverImage || education.coverImage,
            title: title || education.title,
            description: description || education.description,
            more: more || education.more,
            youtubeLinks: youtubeLinks || education.youtubeLinks,
            district: district || education.district,
            year: year || education.year
        });

        return res.status(200).json({ message: 'Education updated' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}
