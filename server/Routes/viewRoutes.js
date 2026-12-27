const express = require("express");
const {
  renderCategory,
  renderProductsByCategory,
  renderProductDetail,
} = require("../Controller/viewController");

const CategoryModel = require("../Models/CategoryModel");
const { waLink } = require("../Utils/whatsapp");

const router = express.Router();

// بيانات مشتركة بين كل الصفحات (النافبار والفوتر)
router.use(async (req, res, next) => {
  try {
    res.locals.footerCategories = await CategoryModel.find({}, "name").lean();
    res.locals.contactUrl = waLink("أهلاً السعدي برينت، عايز أستفسر عن...");
    next();
  } catch (error) {
    next(error);
  }
});

router.get("/", renderCategory);
router.get("/category/:id/products", renderProductsByCategory);
router.get("/product/:id", renderProductDetail);

// أي رابط تاني = صفحة 404 بنفس شكل الموقع
router.use((req, res) => {
  res.status(404).render("error", {
    title: "الصفحة مش موجودة | السعدي برينت",
    message: "الصفحة اللي بتدور عليها مش موجودة.",
  });
});

module.exports = router;
