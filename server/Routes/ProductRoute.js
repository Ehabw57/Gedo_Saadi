const express = require("express");
const {
  MAX_IMAGES,
  getAllProducts,
  createProduct,
  deleteProduct,
  updateProduct,
  getProductById,
} = require("../Controller/ProductController");
const upload = require("../Middleware/Multer");
const adminAuth = require("../Middleware/authorMiddle");

const ProductRouter = express.Router();

// رفع أكتر من صورة (الحقل اسمه images) مع رد واضح لو حصل خطأ في الرفع
const uploadImages = (req, res, next) => {
  upload.array("images", MAX_IMAGES)(req, res, (err) => {
    if (!err) return next();
    const message =
      err.code === "LIMIT_UNEXPECTED_FILE"
        ? `Maximum ${MAX_IMAGES} images`
        : err.message;
    res.status(400).json({ message });
  });
};

ProductRouter.get("/", getAllProducts);
ProductRouter.get("/:id", getProductById);
ProductRouter.post("/", adminAuth, uploadImages, createProduct);
ProductRouter.put("/:id", adminAuth, uploadImages, updateProduct);
ProductRouter.delete("/:id", adminAuth, deleteProduct);

module.exports = ProductRouter;
