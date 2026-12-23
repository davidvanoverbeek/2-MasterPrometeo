const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true, unique: true },
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      trim: true,
      minlength: [8, "La contraseña tiene que tener un minimo de 8 caracteres"],
    },
    avatar: {
      type: String,
      required: false,
      default: "https://res.cloudinary.com/jz0ksn1g/image/upload/v1798054214/a1t2vkxikaky7opjc9tq.jpg"
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

userSchema.pre("save", function () {
  if (!this.isModified("password")) {
    return;
  }
  this.password = bcrypt.hashSync(this.password, 10);
});

const User = mongoose.model("User", userSchema);
module.exports = User;
