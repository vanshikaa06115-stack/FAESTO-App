import jwt from 'jsonwebtoken'

const authmiddleware = async (req, res, next) => {
    const { token } = req.headers;
    if (!token) {
        return res.json({ success: false, message: 'Not Authorized Login Again' })
    }
    try {
        const tokendecode = jwt.verify(token, process.env.JWT_SECRET);
        req.body.userid = tokendecode.id
        next();
    } catch (error) {
        req.json({ success: false, message: 'Error' })
    }
}

export default authmiddleware;