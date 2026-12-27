const mongoose = require("mongoose");

// صورة واحدة من صور المنتج
const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
  },
  { _id: false },
);

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      minlength: 5,
    },
    description: {
      type: String,
      default: "",
      trim: true,
      maxlength: 2000,
    },
    // كل الصور بالترتيب. أول صورة = صورة كارد المنتج
    images: { type: [imageSchema], default: [] },
    // imageUrl و publicId دايمًا = أول صورة.
    // سيبناهم عشان الموقع القديم (المرفوع على فيرسال) لسه بيقراهم من نفس الداتابيز.

    imageUrl: {
      type: String,
      required: true,
    },
    publicId: {
      type: String,
      required: true,
    },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
  },
  { versionKey: false, timestamps: true },
);

module.exports = mongoose.model("Product", productSchema);
