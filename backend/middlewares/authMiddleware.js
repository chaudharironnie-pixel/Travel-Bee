import User from "../models/user.model.js";

export const requireSignIn = async (req, res, next) => {
  try {
    const token = req.cookies.X_TTMS_access_token;
    
    if (!token) {
      return res.status(401).send({
        success: false,
        message: "Unauthorized - No token provided",
      });
    }

    req.user = { id: token };
    return next();
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Server Error",
    });
  }
};

//Admin access
export const isAdmin = async (req, res, next) => {
  // console.log(req.user.id);
  try {
    const user = await User.findById(req.user.id);
    if (user.user_role === 1) {
      next();
    } else {
      return res.status(401).send({
        success: false,
        message: "Unautorized Access",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(401).send({
      success: false,
      message: "Error in admin middleware",
      error,
    });
  }
};
