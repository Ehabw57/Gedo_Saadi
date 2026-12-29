// const mongoose = require("mongoose");
// const CategoryModel = require("../Models/CategoryModel");
// const ProductModel = require("../Models/ProductModel");
// const { getImages, optimize } = require("../Utils/productImages");
// const { waLink } = require("../Utils/whatsapp");

// /* ============================================================
//    صورة الهيرو: حط هنا رابط الصورة بعد ما ترفعها على كلاوديناري.
//    لو سيبته فاضي بيظهر خلفية بنفسجي متدرجة بدل الصورة.
//    (أو تقدر تحطه في متغير بيئة اسمه HERO_IMAGE_URL)
//    ============================================================ */
// const HERO_IMAGE_URL =
//   process.env.HERO_IMAGE_URL ||
//   "https://res.cloudinary.com/dyscwm2od/image/upload/v1798321894/alsaady_print_vbgyeq.jpg";

// const SITE_NAME = "السعدي برينت";

// // مقاسات الصور في كل مكان (القص بيطابق شكل الكارد في الديزاين)
// const T_CATEGORY = "c_fill,g_auto,w_800,h_600,q_auto,f_auto"; // 4:3
// const T_CARD = "c_fill,g_auto,w_600,h_600,q_auto,f_auto"; // 1:1
// const T_MAIN = "c_fill,g_auto,w_1000,h_1000,q_auto,f_auto"; // 1:1
// const T_THUMB = "c_fill,g_auto,w_200,h_200,q_auto,f_auto"; // 1:1

// const notFound = (res, title, message) =>
//   res
//     .status(404)
//     .render("error", { title: `${title} | ${SITE_NAME}`, message });

// const serverError = (res, error, message) => {
//   console.error(error);
//   res.status(500).render("error", {
//     title: `خطأ | ${SITE_NAME}`,
//     message,
//   });
// };

// const renderCategory = async (req, res) => {
//   try {
//     const categories = await CategoryModel.find({});
//     res.render("home", {
//       title: `${SITE_NAME} | طباعة مذكرات وهدايا بتصميمك`,
//       description:
//         "طباعة مذكرات تعليمية ألوان، وتيشيرتات ومجات وهودي وتابلوهات وهدايا بتصميمك الخاص.",
//       heroImage: optimize(HERO_IMAGE_URL, "q_auto,f_auto,w_2000"),
//       categories: categories.map((cat) => ({
//         ...cat.toObject(),
//         cardImage: optimize(cat.imageUrl, T_CATEGORY),
//       })),
//     });
//   } catch (error) {
//     serverError(res, error, "حصلت مشكلة أثناء تحميل الصفحة، حاول مرة تانية.");
//   }
// };

// const renderProductsByCategory = async (req, res) => {
//   try {
//     const categoryId = req.params.id;
//     const category = mongoose.isValidObjectId(categoryId)
//       ? await CategoryModel.findById(categoryId)
//       : null;

//     if (!category) {
//       return notFound(res, "القسم مش موجود", "القسم اللي بتدور عليه مش موجود.");
//     }

//     const products = await ProductModel.find({ categoryId });

//     res.render("products", {
//       title: `${category.name} | ${SITE_NAME}`,
//       description: `تصفح منتجات قسم ${category.name} من ${SITE_NAME}.`,
//       category: category.toObject(),
//       products: products.map((p) => ({
//         _id: p._id,
//         name: p.name,
//         description: p.description,
//         cardImage: optimize(getImages(p)[0]?.url, T_CARD),
//       })),
//     });
//   } catch (error) {
//     serverError(res, error, "حصلت مشكلة أثناء تحميل المنتجات، حاول مرة تانية.");
//   }
// };

// const renderProductDetail = async (req, res) => {
//   try {
//     const productId = req.params.id;
//     const product = mongoose.isValidObjectId(productId)
//       ? await ProductModel.findById(productId).populate("categoryId", "name")
//       : null;

//     if (!product || !product.categoryId) {
//       return notFound(
//         res,
//         "المنتج مش موجود",
//         "المنتج اللي بتدور عليه مش موجود.",
//       );
//     }

//     const category = product.categoryId;
//     const images = getImages(product).map((img) => ({
//       large: optimize(img.url, T_MAIN),
//       thumb: optimize(img.url, T_THUMB),
//     }));

//     // رابط الصفحة نفسها (بيتحط في رسالة الواتس عشان واتساب يعرض معاينة بصورة المنتج)
//     const proto = req.get("x-forwarded-proto") || req.protocol;
//     const pageUrl = `${proto}://${req.get("host")}/product/${product._id}`;

//     const message = `أهلاً ${SITE_NAME}، عايز أطلب منتج: ${product.name} (قسم ${category.name})\n${pageUrl}`;

//     res.render("product", {
//       title: `${product.name} | ${SITE_NAME}`,
//       description:
//         product.description?.slice(0, 160) ||
//         `${product.name} من قسم ${category.name} في ${SITE_NAME}.`,
//       ogImage: images[0]?.large,
//       product: {
//         _id: product._id,
//         name: product.name,
//         description: product.description,
//       },
//       category: { _id: category._id, name: category.name },
//       images,
//       hasManyImages: images.length > 1,
//       orderUrl: waLink(message),
//     });
//   } catch (error) {
//     serverError(res, error, "حصلت مشكلة أثناء تحميل المنتج، حاول مرة تانية.");
//   }
// };
// module.exports = {
//   renderCategory,
//   renderProductsByCategory,
//   renderProductDetail,
// };

const mongoose = require("mongoose");
const CategoryModel = require("../Models/CategoryModel");
const ProductModel = require("../Models/ProductModel");
const { getImages, optimize } = require("../Utils/productImages");
const { waLink } = require("../Utils/whatsapp");

/* ============================================================
   صورة الهيرو: حط هنا رابط الصورة بعد ما ترفعها على كلاوديناري.
   لو سيبته فاضي بيظهر خلفية بنفسجي متدرجة بدل الصورة.
   (أو تقدر تحطه في متغير بيئة اسمه HERO_IMAGE_URL)
   ============================================================ */
const HERO_IMAGE_URL =
  process.env.HERO_IMAGE_URL ||
  "https://res.cloudinary.com/dnwysflof/image/upload/v1798578676/alsaady_print_hero.jpg";
// "https://res.cloudinary.com/dyscwm2od/image/upload/v1798321894/alsaady_print_vbgyeq.jpg";

const SITE_NAME = "السعدي برينت";

// مقاسات الصور في كل مكان (القص بيطابق شكل الكارد في الديزاين)
const T_CATEGORY = "c_fill,g_auto,w_800,h_600,q_auto,f_auto"; // 4:3
const T_CARD = "c_fill,g_auto,w_600,h_600,q_auto,f_auto"; // 1:1
const T_MAIN = "c_fill,g_auto,w_1000,h_1000,q_auto,f_auto"; // 1:1
const T_THUMB = "c_fill,g_auto,w_200,h_200,q_auto,f_auto"; // 1:1

const notFound = (res, title, message) =>
  res
    .status(404)
    .render("error", { title: `${title} | ${SITE_NAME}`, message });

const serverError = (res, error, message) => {
  console.error(error);
  res.status(500).render("error", {
    title: `خطأ | ${SITE_NAME}`,
    message,
  });
};

const renderCategory = async (req, res) => {
  try {
    const categories = await CategoryModel.find({});
    res.render("home", {
      title: `${SITE_NAME} | طباعة مذكرات وهدايا بتصميمك`,
      description:
        "طباعة مذكرات تعليمية ألوان، وتيشيرتات ومجات وهودي وتابلوهات وهدايا بتصميمك الخاص.",
      heroImage: optimize(HERO_IMAGE_URL, "c_limit,w_2000,q_auto,f_auto"),
      categories: categories.map((cat) => ({
        ...cat.toObject(),
        cardImage: optimize(cat.imageUrl, T_CATEGORY),
      })),
    });
  } catch (error) {
    serverError(res, error, "حصلت مشكلة أثناء تحميل الصفحة، حاول مرة تانية.");
  }
};

const renderProductsByCategory = async (req, res) => {
  try {
    const categoryId = req.params.id;
    const category = mongoose.isValidObjectId(categoryId)
      ? await CategoryModel.findById(categoryId)
      : null;

    if (!category) {
      return notFound(res, "القسم مش موجود", "القسم اللي بتدور عليه مش موجود.");
    }

    const products = await ProductModel.find({ categoryId });

    res.render("products", {
      title: `${category.name} | ${SITE_NAME}`,
      description: `تصفح منتجات قسم ${category.name} من ${SITE_NAME}.`,
      category: category.toObject(),
      products: products.map((p) => ({
        _id: p._id,
        name: p.name,
        description: p.description,
        cardImage: optimize(getImages(p)[0]?.url, T_CARD),
      })),
    });
  } catch (error) {
    serverError(res, error, "حصلت مشكلة أثناء تحميل المنتجات، حاول مرة تانية.");
  }
};

const renderProductDetail = async (req, res) => {
  try {
    const productId = req.params.id;
    const product = mongoose.isValidObjectId(productId)
      ? await ProductModel.findById(productId).populate("categoryId", "name")
      : null;

    if (!product || !product.categoryId) {
      return notFound(
        res,
        "المنتج مش موجود",
        "المنتج اللي بتدور عليه مش موجود.",
      );
    }

    const category = product.categoryId;
    const images = getImages(product).map((img) => ({
      large: optimize(img.url, T_MAIN),
      thumb: optimize(img.url, T_THUMB),
    }));

    // رابط الصفحة نفسها (بيتحط في رسالة الواتس عشان واتساب يعرض معاينة بصورة المنتج)
    const proto = req.get("x-forwarded-proto") || req.protocol;
    const pageUrl = `${proto}://${req.get("host")}/product/${product._id}`;

    const message = `أهلاً ${SITE_NAME}، عايز أطلب منتج: ${product.name} (قسم ${category.name})\n${pageUrl}`;

    res.render("product", {
      title: `${product.name} | ${SITE_NAME}`,
      description:
        product.description?.slice(0, 160) ||
        `${product.name} من قسم ${category.name} في ${SITE_NAME}.`,
      ogImage: images[0]?.large,
      product: {
        _id: product._id,
        name: product.name,
        description: product.description,
      },
      category: { _id: category._id, name: category.name },
      images,
      hasManyImages: images.length > 1,
      orderUrl: waLink(message),
    });
  } catch (error) {
    serverError(res, error, "حصلت مشكلة أثناء تحميل المنتج، حاول مرة تانية.");
  }
};

module.exports = {
  renderCategory,
  renderProductsByCategory,
  renderProductDetail,
};
