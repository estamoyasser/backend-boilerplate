import bcrypt from "bcrypt";
import User from "../models/userModel.js";


const register = async (req, res) => {
    const {name, username, password} = req.body

    const hashedPassword = await bcrypt.hash(password, 10);

    const newRecord = await User.create({
            name,
            username,
            password: hashedPassword,
    });

    res.json({message: "Successfully Registered!"});
};

const login = async (req, res) => {
    const {username, password} = req.body;

    //find the username in db
    const user = await User.findOne({ username });

    if (!user) {
        res.json({error: "Invalid Credential"});
        return;
    }

    //check password
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
        res.json({error: "Invalid Credential"});
        return;
    }

    //save to session
    req.session.userId = user._id;

    res.json({message: "Logged in Successfully"});
};

const logout = async (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            res.json({error: error.message});
            return;
        }
        
        res.clearCookie("connect.sid");
        res.json({message: "Logout Successfully!"});
    });
};

export { register, login, logout };
