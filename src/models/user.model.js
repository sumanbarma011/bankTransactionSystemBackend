const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email address is required"],
      unique: true,
      lowercase: true,
      match: [/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, "Invalid email address"],
      trim: true,
    },
    name: { type: String, required: [true, "Name is required"] },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must contain more than 8 characters"],
      select: false,
    },
  },
  { timestamps: true },
);

// pre checks the schema before saving the userSchema
userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }
  const hash = await bcrypt.hash(this.password, 10);
  this.password = hash;
  return;
});
userSchema.methods.comparePassword = async function (password) {
  console.log(password, this.password);

  return await bcrypt.compare(password, this.password);
};
const userModel = mongoose.model("user", userSchema);
module.exports = userModel;
