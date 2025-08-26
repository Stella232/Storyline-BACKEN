import User from '../models/user.model';

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getOneUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteUser = async (req, res) => {
    // make disabled true
    try {
        const id = req.params.id;
        const currentUser = await User.findById(id);
        if (!currentUser) {
            return res.status(404).json({ error: 'User not found' });
        }
        await User.findByIdAndUpdate(id, { disabled: !currentUser.disabled });
        return res.status(200).json({ message: 'User deleted' });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const patchUser = async (req, res) => {
    try {
        const id = req.params.id;
        const { admin, expert } = req.body;

        const currentUser = await User.findById(id);
        if (!currentUser) {
            return res.status(404).json({ error: 'User not found' });
        }
        await User.findByIdAndUpdate(id, { isExpert: expert, isAdmin: admin });
        return res.status(200).json({ message: 'User updated' });
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};
