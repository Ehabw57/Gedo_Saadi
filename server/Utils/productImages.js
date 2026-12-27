// بترجع صور المنتج كمصفوفة { url, publicId }.
// لو المنتج قديم (قبل التحديث) وماعندوش images، بنعتبر imageUrl هي الصورة الوحيدة.
function getImages(product) {
  if (product.images && product.images.length) {
    return product.images.map((i) => ({ url: i.url, publicId: i.publicId }));
  }
  if (product.imageUrl) {
    return [{ url: product.imageUrl, publicId: product.publicId }];
  }
  return [];
}

// بتضيف تحويلات Cloudinary على الرابط (قص + ضغط + أفضل صيغة) عشان الصفحة تتحمل أسرع.
// لو الرابط مش من Cloudinary بترجعه زي ما هو.
function optimize(url, transform) {
  if (
    !url ||
    !url.includes("res.cloudinary.com") ||
    !url.includes("/upload/")
  ) {
    return url;
  }
  return url.replace("/upload/", `/upload/${transform}/`);
}

module.exports = { getImages, optimize };
