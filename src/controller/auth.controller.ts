import generateToken from '../jwt/generateToken';
import bcrypt from 'bcryptjs';
import User from '../models/user.model';

export async function signup(req, res) {
    try {
        // get all info from the request body
        const { firstName, lastName, profilePicture, phone, email, password, address, occupation, isAdmin, isExpert, confirmPassword } = req.body;

        //Check if the password and confirmPassword are the same
        if (password !== confirmPassword) {
            return res.status(400).json({ error: "Password Don't Match" });
        }

        //Check if the email is already in use
        const currentUser = await User.findOne({ email });

        if (currentUser) {
            return res.status(400).json({ error: 'Email already in use' });
        }

        //Hash the passwordA
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = await bcrypt.hashSync(password, salt);

        //Create a new user
        const newUser = await User.create({
            firstName,
            lastName,
            email,
            phone,
            address,
            occupation,
            password: hashedPassword,
            profilePicture,
            isAdmin,
            isExpert
        });

        //Send a response
        res.status(201).json({ message: `New ${isAdmin ? 'Admin' : 'User'} Created` });
    } catch (error) {
        console.log('We had an error, ', error.message);
        res.status(500).json({ error: 'An Error Occured' });
    }
}

export async function login(req, res) {
    try {
        // get the email and password from the request body
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Invalid Credentials' });
        }

        //Check if the email is already in use
        const currentUser = await User.findOne({ email });

        if (!currentUser) {
            return res.status(400).json({ error: 'Invalid Credentials' });
        }
        // check if the user is disabled
        if (currentUser.disabled) {
            return res.status(400).json({ error: 'User is disabled' });
        }

        //Check if the password is valid
        const isPasswordValid = await bcrypt.compare(password, currentUser.password);

        if (!isPasswordValid) {
            return res.status(400).json({ error: 'Invalid Credentials' });
        }

        //Generate a token
        const token = generateToken(currentUser._id);

        const response = (currentUser as any)._doc;
        delete response.password;
        //Send a response
        res.status(200).json({ ...response, token });
    } catch (error) {
        console.log('We had an error, ', error.message);
        res.status(500).json({ error: 'An Error Occured' });
    }
}

export function logout(req, res) {
    try {
        res.clearCookie('token');
        res.status(200).json({ message: 'Logged Out' });
    } catch (error) {
        console.log('We had an error, ', error.message);
        res.status(500).json({ error: 'An Error Occured' });
    }
}

export const validateUser = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email: email });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.status(200).json({ message: 'User Exist' });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export async function changePassword(req, res) {
    try {
        const { email, password, confirmPassword } = req.body;

        if (password !== confirmPassword) {
            return res.status(400).json({ error: "Password Don't Match" });
        }

        const currentUser = await User.findOne({ email });

        if (!currentUser) {
            return res.status(400).json({ error: 'User not found' });
        }

        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = await bcrypt.hashSync(password, salt);

        await User.findByIdAndUpdate(currentUser._id, { password: hashedPassword });
        return res.status(200).json({ message: 'Password Changed' });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
