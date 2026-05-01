


export const isAdmin = (req, res, next) => {
    try {
        // Get user role from protect middleware
        const role = req.user.role
       

        if (role !== "admin") {
            return res.status(403).json({ message: "Access denied. Admins only." });
        }
        next()
    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
}