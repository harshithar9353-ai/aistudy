const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const nodemailer = require("nodemailer");

// Generate JWT
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    {
      expiresIn:
        process.env.JWT_EXPIRES || "7d",
    }
  );
};

// Email transporter
const transporter =
  nodemailer.createTransport({
    service: "gmail",

    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

// ================= SIGNUP =================

exports.signup = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
    } = req.body;

    const exists =
      await User.findOne({ email });

    if (exists) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashed =
      await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
    });

    res.status(201).json({
      token: generateToken(user._id),
      user,
    });
  } catch (err) {
    console.error(
      "SIGNUP ERROR:",
      err
    );

    res.status(500).json({
      message: err.message,
    });
  }
};

// ================= LOGIN =================

exports.login = async (req, res) => {
  try {
    const {
      email,
      password,
    } = req.body;

    const user =
      await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    const match =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!match) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    res.json({
      token: generateToken(user._id),
      user,
    });
  } catch (err) {
    console.error(
      "LOGIN ERROR:",
      err
    );

    res.status(500).json({
      message: err.message,
    });
  }
};

// ================= FORGOT PASSWORD =================

exports.forgotPassword = async (
  req,
  res
) => {
  try {
    const { email } = req.body;

    const user =
      await User.findOne({ email });

    if (!user) {
      return res.json({
        message:
          "If this email exists, a reset link has been sent.",
      });
    }

    const resetToken =
      crypto
        .randomBytes(32)
        .toString("hex");

    user.resetPasswordToken =
      resetToken;

    user.resetPasswordExpire =
      Date.now() +
      15 * 60 * 1000;

    await user.save();

    const resetUrl =
      `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

    const info =
      await transporter.sendMail({
        from: process.env.EMAIL_USER,

        to: user.email,

        subject:
          "StudySync AI - Password Reset",

        html: `
          <div style="font-family:Arial,sans-serif;padding:20px">
            <h2>Reset Your Password</h2>

            <p>
              You requested a password reset
              for your StudySync AI account.
            </p>

            <a
              href="${resetUrl}"
              style="
                display:inline-block;
                padding:12px 24px;
                background:#7c3aed;
                color:white;
                text-decoration:none;
                border-radius:8px;
                margin:16px 0;
              "
            >
              Reset Password
            </a>

            <p>
              This link will expire in 15 minutes.
            </p>

            <p>
              If you did not request this,
              please ignore this email.
            </p>
          </div>
        `,
      });

    console.log(
      "Password reset email sent:",
      info.response
    );

    res.json({
      message:
        "Reset link sent to your email",
    });
  } catch (err) {
    console.error(
      "FORGOT PASSWORD ERROR:",
      err
    );

    res.status(500).json({
      message:
        "Failed to send reset link",
    });
  }
};

// ================= RESET PASSWORD =================

exports.resetPassword = async (
  req,
  res
) => {
  try {
    const { password } =
      req.body;

    if (
      !password ||
      password.length < 6
    ) {
      return res.status(400).json({
        message:
          "Password must be at least 6 characters",
      });
    }

    const user =
      await User.findOne({
        resetPasswordToken:
          req.params.token,

        resetPasswordExpire: {
          $gt: Date.now(),
        },
      });

    if (!user) {
      return res.status(400).json({
        message:
          "Invalid or expired token",
      });
    }

    user.password =
      await bcrypt.hash(
        password,
        10
      );

    user.resetPasswordToken =
      undefined;

    user.resetPasswordExpire =
      undefined;

    await user.save();

    res.json({
      message:
        "Password reset successful",
    });
  } catch (err) {
    console.error(
      "RESET PASSWORD ERROR:",
      err
    );

    res.status(500).json({
      message: err.message,
    });
  }
};

// ================= UPDATE PROFILE =================

exports.updateProfile = async (
  req,
  res
) => {
  try {
    const {
      name,
      email,
    } = req.body;

    const user =
      await User.findByIdAndUpdate(
        req.user.id,
        {
          name,
          email,
        },
        {
          new: true,
        }
      ).select("-password");

    res.json({
      user,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ================= UPDATE PASSWORD =================

exports.updatePassword = async (
  req,
  res
) => {
  try {
    const {
      currentPassword,
      newPassword,
    } = req.body;

    const user =
      await User.findById(
        req.user.id
      );

    const isMatch =
      await bcrypt.compare(
        currentPassword,
        user.password
      );

    if (!isMatch) {
      return res.status(400).json({
        message:
          "Current password is incorrect",
      });
    }

    user.password =
      await bcrypt.hash(
        newPassword,
        10
      );

    await user.save();

    res.json({
      message:
        "Password updated successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};