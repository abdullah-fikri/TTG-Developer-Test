import User from "../models/user.model.js";
import { validationResult } from "express-validator";
import { hashPassword } from "../utils/hashPassword.util.js";
import hateoas from "../utils/hateoas.util.js";

/**
 * POST /user/register
 * @summary Register new user
 * @tags User
 * @param {object} request.body.required - User data
 * @example request - Register user
 * {
 *   "fullName": "Abdullah Fikri",
 *   "email": "fikri@gmail.com",
 *   "password": "password123",
 *   "confirmPassword": "password123"
 * }
 * @return {object} 201 - User created
 * @return {object} 400 - Validation error / Email exists
 */

// create user
async function createUser(req, res) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "validation error",
        result: errors.array(),
      });
    }

    const { fullName, email, password } = req.body;
    const hashed = await hashPassword(password);

    await User.create({
      fullName,
      email,
      password: hashed,
    });

    return res.status(201).json({
      success: true,
      message: "success create user",
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Email is exist",
      });
    }
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

/**
 * GET /users
 * @summary Get all users (paginated)
 * @tags User
 * @param {number} page.query - Page number
 * @param {number} limit.query - Data per page
 * @return {object} 200 - Success
 */

// get all users
async function getAllUsers(req, res) {
  try {
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 5
  
    const offset = (page - 1 ) * limit

    // total data
    const totalData = await User.countDocuments()

    // total page
    const totalPage = Math.ceil(totalData / limit)


    const users = await User.find()
      .select("-password -__v")
      .sort({ createdAt: -1 })
      .skip(offset)
      .limit(limit)

    return res.status(200).json({
      success: true,
      message: "success get all data users",
      meta: hateoas(req, page, limit, totalPage),
      data: users,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

/**
 * GET /user/{id}
 * @summary Get user by id
 * @tags User
 * @param {string} id.path.required - User id
 * @return {object} 200 - User found
 * @return {object} 404 - User not found
 */

// get user by id
async function getUserById(req, res) {
  try {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
      return res.status(400).json({
        success: false,
        message: 'validation error'
      })
    }
    const user = await User.findById(req.params.id).select("-password -__v");

    if (user) {
      return res.status(200).json({
        success: true,
        message: "success get data user",
        data: user,
      });
    }

    return res.status(404).json({
      success: false,
      message: "user not found",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}


/**
 * DELETE /user/{id}
 * @summary Delete user by id
 * @tags User
 * @param {string} id.path.required - User id
 * @return {object} 200 - User deleted
 * @return {object} 404 - User not found
 */

// delete user by id
async function deleteUserById(req, res) {
  try {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
      return res.status(400).json({
        success: false,
        message: 'validation error'
      })
    }
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "user not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "success delete user",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export default {
  createUser,
  getAllUsers,
  getUserById,
  deleteUserById
};
