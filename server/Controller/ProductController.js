// const fs = require("fs");
// const Products = require("../Models/ProductModel");
// const Categories = require("../Models/CategoryModel");
// const { uploadImage, deleteImage } = require("../Utils/cloudinary");
// // const { request } = require("http");
// // const resizeImage = require("../Utils/imageProcess");

// const { getImages } = require("../Utils/productImages");

// const MAX_IMAGES = 8;

// /* ---------- دوال مساعدة ---------- */

// // بترفع الملفات على كلاوديناري بالترتيب. لو واحد فشل بتمسح اللي اترفع قبله.
// async function uploadFiles(files) {
//   const uploaded = [];
//   try {
//     for (const file of files) {
//       const { imageUrl, publicId } = await uploadImage(file.path, "products");
//       uploaded.push({ url: imageUrl, publicId });
//     }
//     return uploaded;
//   } catch (err) {
//     await Promise.allSettled(uploaded.map((i) => deleteImage(i.publicId)));
//     throw err;
//   }
// }

// // بتمسح الملفات المؤقتة اللي multer حفظها على السيرفر
// function removeTempFiles(files) {
//   (files || []).forEach((f) => {
//     try {
//       fs.unlinkSync(f.path);
//     } catch (e) {
//       /* الملف اتمسح قبل كده */
//     }
//   });
// }

// // بتمسح صور من كلاوديناري (لو فشلت ما توقفش الطلب)
// function deleteImages(images) {
//   return Promise.allSettled(images.map((i) => deleteImage(i.publicId)));
// }

// // أول صورة = صورة الكارد، فبنحدّث imageUrl و publicId منها
// function syncCover(product) {
//   product.imageUrl = product.images[0].url;
//   product.publicId = product.images[0].publicId;
// }

// /* ---------- الكنترولرز ---------- */

// async function getAllProducts(req, res) {
//   try {
//     const products = await Products.find().populate("categoryId", "name");
//     res.json(products);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// }
// //get product by id
// async function getProductById(req, res) {
//   try {
//     const product = await Products.findById(req.params.id);
//     if (!product) {
//       return res.status(404).json({ message: "Product not found" });
//     }
//     res.json(product);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// }
// async function createProduct(req, res) {
//   const files = req.files || [];

//   try {
//     const { name, description, categoryId } = req.body;

//     if (!(await Categories.findById(categoryId))) {
//       return res.status(400).json({ message: "Invalid categoryId" });
//     }

//     if (files.length === 0) {
//       return res
//         .status(400)
//         .json({ message: "At least one image is required" });
//     }

//     // الملفات بتترفع بنفس ترتيب ما وصلت، فأول واحدة هي الغلاف
//     const images = await uploadFiles(files);

//     const product = new Products({
//       name,
//       description,
//       categoryId,
//       images,
//       imageUrl: images[0].url,
//       publicId: images[0].publicId,
//     });
//     const savedProduct = await product.save();
//     res.status(201).json(savedProduct);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   } finally {
//     removeTempFiles(files);
//   }
// }

// async function updateProduct(req, res) {
//   const files = req.files || [];

//   try {
//     const product = await Products.findById(req.params.id);
//     if (!product) {
//       return res.status(404).json({ message: "Product not found" });
//     }

//     const { name, description, categoryId, imageOrder } = req.body;

//     if (categoryId && !(await Categories.findById(categoryId))) {
//       return res.status(400).json({ message: "Invalid categoryId" });
//     }

//     const current = getImages(product);

//     // imageOrder = ترتيب الصور النهائي. كل عنصر إما publicId لصورة قديمة
//     // أو "new:0" و "new:1"... يعني الملف رقم كذا من الملفات الجديدة.
//     // أي صورة قديمة مش موجودة فيه = اتمسحت.
//     let order;
//     if (imageOrder !== undefined) {
//       order = JSON.parse(imageOrder);
//       if (!Array.isArray(order)) {
//         return res.status(400).json({ message: "Invalid imageOrder" });
//       }
//     } else {
//       order = [
//         ...current.map((i) => i.publicId),
//         ...files.map((_, i) => `new:${i}`),
//       ];
//     }

//     const slots = [];
//     for (const token of order) {
//       const match = /^new:(\d+)$/.exec(token);
//       if (match) {
//         const index = Number(match[1]);
//         if (!files[index]) {
//           return res.status(400).json({ message: "Invalid imageOrder" });
//         }
//         slots.push({ isNew: true, index });
//       } else {
//         const old = current.find((i) => i.publicId === token);
//         if (!old) {
//           return res.status(400).json({ message: "Invalid imageOrder" });
//         }
//         slots.push({ isNew: false, image: old });
//       }
//     }

//     if (slots.length === 0) {
//       return res
//         .status(400)
//         .json({ message: "At least one image is required" });
//     }
//     if (slots.length > MAX_IMAGES) {
//       return res.status(400).json({ message: `Maximum ${MAX_IMAGES} images` });
//     }

//     // نرفع الجديد بس
//     const newSlots = slots.filter((s) => s.isNew);
//     const uploaded = await uploadFiles(newSlots.map((s) => files[s.index]));
//     newSlots.forEach((slot, i) => {
//       slot.image = uploaded[i];
//     });

//     const finalImages = slots.map((s) => s.image);
//     const removed = current.filter(
//       (c) => !finalImages.some((f) => f.publicId === c.publicId),
//     );

//     if (name !== undefined) product.name = name;
//     if (description !== undefined) product.description = description;
//     if (categoryId) product.categoryId = categoryId;
//     product.images = finalImages;
//     syncCover(product);

//     try {
//       await product.save();
//     } catch (saveError) {
//       // الحفظ فشل: امسح اللي لسه مترفوع عشان ما يفضلش يتيم على كلاوديناري
//       await deleteImages(uploaded);
//       throw saveError;
//     }
//     await deleteImages(removed);

//     res.json(product);
//   } catch (error) {
//     console.log(error);
//     res.status(400).json({ message: error.message });
//   } finally {
//     removeTempFiles(files);
//   }
// }

// async function deleteProduct(req, res) {
//   try {
//     const product = await Products.findByIdAndDelete(req.params.id);
//     if (!product) {
//       return res.status(404).json({ message: "Product not found" });
//     }
//     await deleteImages(getImages(product));

//     res.json({ message: "Product deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// }

// module.exports = {
//   MAX_IMAGES,
//   getAllProducts,
//   getProductById,
//   createProduct,
//   updateProduct,
//   deleteProduct,
// };

const fs = require("fs");
const Products = require("../Models/ProductModel");
const Categories = require("../Models/CategoryModel");
const { uploadImage, deleteImage } = require("../Utils/cloudinary");
const { getImages } = require("../Utils/productImages");

const MAX_IMAGES = 8;

/* ---------- دوال مساعدة ---------- */

// بترفع الملفات على كلاوديناري كلها مع بعض (أسرع بكتير من واحدة واحدة، وده مهم على فيرسال
// عشان الدالة ليها وقت محدد)، والنتيجة بنفس ترتيب الملفات. لو واحد فشل بتمسح اللي اترفع.
async function uploadFiles(files) {
  const results = await Promise.allSettled(
    files.map((file) => uploadImage(file.path, "products")),
  );

  const uploaded = results
    .filter((r) => r.status === "fulfilled")
    .map((r) => ({ url: r.value.imageUrl, publicId: r.value.publicId }));

  const failed = results.find((r) => r.status === "rejected");
  if (failed) {
    await Promise.allSettled(uploaded.map((i) => deleteImage(i.publicId)));
    throw failed.reason;
  }

  return results.map((r) => ({
    url: r.value.imageUrl,
    publicId: r.value.publicId,
  }));
}

// بتمسح الملفات المؤقتة اللي multer حفظها على السيرفر
function removeTempFiles(files) {
  (files || []).forEach((f) => {
    try {
      fs.unlinkSync(f.path);
    } catch (e) {
      /* الملف اتمسح قبل كده */
    }
  });
}

// بتمسح صور من كلاوديناري (لو فشلت ما توقفش الطلب)
function deleteImages(images) {
  return Promise.allSettled(images.map((i) => deleteImage(i.publicId)));
}

// أول صورة = صورة الكارد، فبنحدّث imageUrl و publicId منها
function syncCover(product) {
  product.imageUrl = product.images[0].url;
  product.publicId = product.images[0].publicId;
}

/* ---------- الكنترولرز ---------- */

async function getAllProducts(req, res) {
  try {
    const products = await Products.find().populate("categoryId", "name");
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getProductById(req, res) {
  try {
    const product = await Products.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function createProduct(req, res) {
  const files = req.files || [];
  try {
    const { name, description, categoryId } = req.body;

    if (!(await Categories.findById(categoryId))) {
      return res.status(400).json({ message: "Invalid categoryId" });
    }
    if (files.length === 0) {
      return res
        .status(400)
        .json({ message: "At least one image is required" });
    }

    // الملفات بتترفع بنفس ترتيب ما وصلت، فأول واحدة هي الغلاف
    const images = await uploadFiles(files);

    const product = new Products({
      name,
      description,
      categoryId,
      images,
      imageUrl: images[0].url,
      publicId: images[0].publicId,
    });
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  } finally {
    removeTempFiles(files);
  }
}

async function updateProduct(req, res) {
  const files = req.files || [];
  try {
    const product = await Products.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const { name, description, categoryId, imageOrder } = req.body;

    if (categoryId && !(await Categories.findById(categoryId))) {
      return res.status(400).json({ message: "Invalid categoryId" });
    }

    const current = getImages(product);

    // imageOrder = ترتيب الصور النهائي. كل عنصر إما publicId لصورة قديمة
    // أو "new:0" و "new:1"... يعني الملف رقم كذا من الملفات الجديدة.
    // أي صورة قديمة مش موجودة فيه = اتمسحت.
    let order;
    if (imageOrder !== undefined) {
      order = JSON.parse(imageOrder);
      if (!Array.isArray(order)) {
        return res.status(400).json({ message: "Invalid imageOrder" });
      }
    } else {
      order = [
        ...current.map((i) => i.publicId),
        ...files.map((_, i) => `new:${i}`),
      ];
    }

    const slots = [];
    for (const token of order) {
      const match = /^new:(\d+)$/.exec(token);
      if (match) {
        const index = Number(match[1]);
        if (!files[index]) {
          return res.status(400).json({ message: "Invalid imageOrder" });
        }
        slots.push({ isNew: true, index });
      } else {
        const old = current.find((i) => i.publicId === token);
        if (!old) {
          return res.status(400).json({ message: "Invalid imageOrder" });
        }
        slots.push({ isNew: false, image: old });
      }
    }

    if (slots.length === 0) {
      return res
        .status(400)
        .json({ message: "At least one image is required" });
    }
    if (slots.length > MAX_IMAGES) {
      return res.status(400).json({ message: `Maximum ${MAX_IMAGES} images` });
    }

    // نرفع الجديد بس
    const newSlots = slots.filter((s) => s.isNew);
    const uploaded = await uploadFiles(newSlots.map((s) => files[s.index]));
    newSlots.forEach((slot, i) => {
      slot.image = uploaded[i];
    });

    const finalImages = slots.map((s) => s.image);
    const removed = current.filter(
      (c) => !finalImages.some((f) => f.publicId === c.publicId),
    );

    if (name !== undefined) product.name = name;
    if (description !== undefined) product.description = description;
    if (categoryId) product.categoryId = categoryId;
    product.images = finalImages;
    syncCover(product);

    try {
      await product.save();
    } catch (saveError) {
      // الحفظ فشل: امسح اللي لسه مترفوع عشان ما يفضلش يتيم على كلاوديناري
      await deleteImages(uploaded);
      throw saveError;
    }

    await deleteImages(removed);
    res.json(product);
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: error.message });
  } finally {
    removeTempFiles(files);
  }
}

async function deleteProduct(req, res) {
  try {
    const product = await Products.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    await deleteImages(getImages(product));
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = {
  MAX_IMAGES,
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
