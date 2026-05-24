import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponce.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { User } from "../models/user.model.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
};

const publicUser = (user) => ({
  _id: user._id,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  role: user.role,
});

const loginWithRole = async ({ email, password, requiredRole }) => {
  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  const isPasswordValid = await user.isPasswordCorrect(password);

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid email or password");
  }

  if (requiredRole && user.role !== requiredRole) {
    throw new ApiError(403, `${requiredRole} access required`);
  }

  const accessToken = user.generateAccessToken();

  return {
    accessToken,
    user: publicUser(user),
  };
};

export const registerUser = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  if ([firstName, lastName, email, password].some((field) => !field?.trim())) {
    throw new ApiError(400, "All fields are required");
  }

  const existedUser = await User.findOne({ email: email.toLowerCase().trim() });

  if (existedUser) {
    throw new ApiError(409, "User with this email already exists");
  }

  const user = await User.create({
    firstName,
    lastName,
    email,
    password,
    role: "user",
  });

  const accessToken = user.generateAccessToken();

  return res
    .status(201)
    .cookie("accessToken", accessToken, cookieOptions)
    .json(new ApiResponse(201, { user: publicUser(user), accessToken }, "Account created successfully"));
});

export const loginUser = asyncHandler(async (req, res) => {
  const result = await loginWithRole({
    email: req.body.email,
    password: req.body.password,
    requiredRole: "user",
  });

  return res
    .status(200)
    .cookie("accessToken", result.accessToken, cookieOptions)
    .json(new ApiResponse(200, result, "Signed in successfully"));
});

export const loginAdmin = asyncHandler(async (req, res) => {
  const result = await loginWithRole({
    email: req.body.email,
    password: req.body.password,
    requiredRole: "admin",
  });

  return res
    .status(200)
    .cookie("accessToken", result.accessToken, cookieOptions)
    .json(new ApiResponse(200, result, "Admin signed in successfully"));
});

export const logoutUser = asyncHandler(async (_req, res) => {
  return res
    .status(200)
    .clearCookie("accessToken", cookieOptions)
    .json(new ApiResponse(200, {}, "Signed out successfully"));
});

export const getCurrentUser = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .json(new ApiResponse(200, { user: publicUser(req.user) }, "Current user fetched successfully"));
});
