const isAuthenticated = (req, res, next) => {
    if(req.session.userId) {
        res.json({message: "You are already logged in don't do it again!"});
        return;
    }
    next();
};

const isAllowed = (req, res, next) => {
    if(!req.session.userId) {
        res.json({error: "You don't have enough access!"});
        return;
    }

    next();
};

export { isAuthenticated, isAllowed };