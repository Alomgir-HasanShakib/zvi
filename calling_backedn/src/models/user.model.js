import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please add a name"],
    },
    email: {
      type: String,
      required: [true, "Please add an email"],
      unique: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please add a valid email",
      ],
    },
    phone: {
      type: String,
    },
    password: {
      type: String,
      required: [true, "Please add a password"],
      minlength: 12,
      select: false,
    },
    role: {
      type: String,
      enum: ["superadmin", "admin", "calling", "whatsapp", "fieldteam"],
      default: "calling",
    },
    agentNumber: {
      type: String,
      default: "",
    },
    callerId: {
      type: String,
      default: "",
    },
    assignedStates: [
      {
        type: String,
      },
    ],
    profileImage: {
      type: String,
      default: "default.jpg",
    },
    deleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
