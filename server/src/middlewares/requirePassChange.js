

export const requirePasswordChange = async (req, res, next) => {

    if (req.user?.mustChangePassword) {
        return res.status(403).json({
            message: "You must change your password before continuing.",
        });
    }
    next();

}