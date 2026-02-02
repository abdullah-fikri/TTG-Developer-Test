import express from "express";
import { checkSchema } from "express-validator";
import user from "../controllers/user.controller.js";

const router = express.Router();

// router create user
router.post(
  "/user/register",
  checkSchema({
    fullName: {
      isLength: { options: { min: 3 } },
      errorMessage: "fullName must be at 3 characters",
    },
    email: { isEmail: true, errorMessage: "email is not valid" },

    password: {
      isLength: { options: { min: 8 } },
      errorMessage: "password min 8 characters",
    },

    confirmPassword: {
      custom: {
        options: (value, { req }) => {
          if (value !== req.body.password) {
            throw new Error("password does not match");
          }
          return true;
        },
      },
    },
  }),
  user.createUser
);

// router get data allUser
router.get("/users", user.getAllUsers);

// router get data user by id
router.get(
  "/user/:id",
  checkSchema({
    id: {
      in: ["params"],
      isMongoId: {
        errorMessage: "Invalid user id format",
      },
    },
  }),
  user.getUserById
);

// router delete user by id
router.delete(
  "/user/:id",
  checkSchema({
    id: {
      in: ["params"],
      isMongoId: {
        errorMessage: "Invalid user id format",
      },
    },
  }), 
  user.deleteUserById
);
export default router;
