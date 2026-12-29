// import { useLocation, useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import ImageUpload from "../components/uploadImage";
// import Swal from "sweetalert2";
// import NavbarAdmin from "../components/NavbarAdmin";
// import LoginModal from "../components/Login";

// export default function Form() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const { type } = useParams();
//   const location = useLocation();
//   const { item } = location.state || {};
//   const isEdit = !!item;

//   const typeTranslations = {
//     product: "منتج",
//     category: "فئة",
//   };
//   const [formData, setFormData] = useState({
//     name: item?.name || "",
//     category: item?.categoryId?._id || "",
//     image: item?.imageUrl || null,
//   });

//   const [categories, setCategories] = useState([]);

//   useEffect(() => {
//     if (type === "product") {
//       fetch(`${window.SERVERDATA}/category`)
//         .then((res) => res.json())
//         .then((data) => setCategories(data))
//         .catch((err) => {
//           Swal.fire({
//             title: "حدث خطأ!",
//             text: err.message,
//             icon: "error",
//             confirmButtonText: "OK",
//           });
//         });
//     }
//   }, [type]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     const apiUrl = isEdit
//       ? `${window.SERVERDATA}/${type}/${item._id}`
//       : `${window.SERVERDATA}/${type}`;

//     const method = isEdit ? "PUT" : "POST";

//     const formDataToSend = new FormData();
//     formDataToSend.append("name", formData.name);
//     if (type === "product") {
//       formDataToSend.append("categoryId", formData.category);
//     }

//     if (formData.image) {
//       formDataToSend.append("image", formData.image);
//     }
//     try {
//       const res = await fetch(apiUrl, {
//         method,
//         headers: {
//           authorization: sessionStorage.getItem("adminPassword"),
//         },
//         body: formDataToSend,
//       });

//       if ([401, 403].includes(res.status)) {
//         Swal.fire({
//           title: "خطأ في كلمة المرور!",
//           text: `فشل في ${isEdit ? "تحديث" : "إضافة"} ال${
//             typeTranslations[type]
//           }، برجاء التأكد من كلمة المرور.`,
//           icon: "info",
//           confirmButtonText: "موافق",
//         });
//       } else if (res.status === 400) {
//         Swal.fire({
//           title: "خطأ في البيانات!",
//           text: `يرجى التحقق من البيانات المُدخلة الخاصة بـال${typeTranslations[type]}.`,
//           icon: "warning",
//           confirmButtonText: "موافق",
//         });
//       } else {
//         if (!isEdit) setFormData({ name: "", category: "", image: null });
//         Swal.fire({
//           title: "تم بنجاح!",
//           text: `تم ${isEdit ? "تحديث" : "إضافته"} ال${
//             typeTranslations[type]
//           }   بنجاح.`,
//           icon: "success",
//           confirmButtonText: "موافق",
//         });
//       }
//     } catch (error) {
//       Swal.fire({
//         title: "حدث خطأ!",
//         text: error.message || "حدث خطأ غير متوقع، يرجى المحاولة لاحقًا.",
//         icon: "error",
//         confirmButtonText: "موافق",
//       });
//     }
//     setLoading(false);
//   };

//   return (
//     <>
//       {isOpen && <LoginModal onClose={() => setIsOpen(false)} />}
//       <NavbarAdmin setIsOpen={setIsOpen} />
//       <div className="w-full flex justify-center mt-10 mb-6 px-6 lg:px-20">
//         <form
//           className="bg-white rounded-lg shadow-lg p-8 w-full max-w-5xl"
//           onSubmit={handleSubmit}
//         >
//           <h2 className="text-2xl font-bold mb-6 text-center">
//             {isEdit
//               ? `تعديل ${typeTranslations[type]}`
//               : `إضافة ${typeTranslations[type]} `}
//           </h2>
//           <div className="mb-4">
//             <input
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               className="text-right placeholder:text-right p-2  w-full px-3 py-2 border border-blue-400 rounded outline-none focus:ring-2 focus:ring-blue-400"
//               type="text"
//               placeholder="أدخل الاسم"
//               required
//             />
//           </div>
//           {type === "product" && (
//             <div className="mb-4">
//               <select
//                 name="category"
//                 value={formData.category}
//                 onChange={handleChange}
//                 className="text-right placeholder:text-right p-2  w-full px-3 py-2 border border-blue-400 rounded outline-none focus:ring-2 focus:ring-blue-400"
//                 required
//               >
//                 <option value="" disabled>
//                   أختر الفئة
//                 </option>
//                 {categories.length > 0 ? (
//                   categories.map((cat) => (
//                     <option key={cat._id} value={cat._id}>
//                       {cat.name}
//                     </option>
//                   ))
//                 ) : (
//                   <option disabled>تحميل...</option>
//                 )}
//               </select>
//             </div>
//           )}

//           {/* 🖼️ رفع الصورة */}
//           <ImageUpload
//             key={formData.image ? "has-image" : "no-image"}
//             previewx={formData.image}
//             onUpload={(file) => {
//               setFormData((prev) => ({ ...prev, image: file }));
//             }}
//           />

//           <button
//             className="flex justify-center items-center bg-blue-500 text-white p-2 rounded mt-5 w-full hover:bg-blue-600 transition disabled:bg-gray-500"
//             type="submit"
//             disabled={loading}
//           >
//             {loading && (
//               <div className="w-4 h-4 border-2 border-dashed border-white rounded-full animate-spin mr-3"></div>
//             )}
//             {isEdit ? "تحديث" : "إضافة"} {typeTranslations[type]}
//           </button>
//         </form>
//       </div>
//     </>
//   );
// }

// import { useLocation, useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import ImageUpload from "../components/uploadImage";
// import MultiImageUpload from "../components/MultiImageUpload";
// import Swal from "sweetalert2";
// import NavbarAdmin from "../components/NavbarAdmin";
// import LoginModal from "../components/Login";

// const MAX_IMAGES = 8; // لازم يساوي MAX_IMAGES في ProductController

// // بتحوّل صور المنتج اللي جاية من السيرفر لشكل القائمة بتاعة المكوّن
// function toOldImages(product) {
//   const list = product?.images?.length
//     ? product.images
//     : product?.imageUrl
//       ? [{ url: product.imageUrl, publicId: product.publicId }] // منتج قديم قبل التحديث
//       : [];
//   return list.map((img) => ({
//     key: `old-${img.publicId}`,
//     kind: "old",
//     src: img.url,
//     publicId: img.publicId,
//   }));
// }

// export default function Form() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const { type } = useParams();
//   const location = useLocation();
//   const { item } = location.state || {};
//   const isEdit = !!item;

//   const typeTranslations = {
//     product: "منتج",
//     category: "فئة",
//   };

//   const [formData, setFormData] = useState({
//     name: item?.name || "",
//     description: item?.description || "",
//     category: item?.categoryId?._id || "",
//     image: item?.imageUrl || null, // للفئات بس
//   });

//   // صور المنتج (للمنتجات بس)
//   const [images, setImages] = useState(() =>
//     type === "product" ? toOldImages(item) : [],
//   );

//   const [categories, setCategories] = useState([]);

//   useEffect(() => {
//     if (type === "product") {
//       fetch(`${window.SERVERDATA}/category`)
//         .then((res) => res.json())
//         .then((data) => setCategories(data))
//         .catch((err) => {
//           Swal.fire({
//             title: "حدث خطأ!",
//             text: err.message,
//             icon: "error",
//             confirmButtonText: "OK",
//           });
//         });
//     }
//   }, [type]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (type === "product" && images.length === 0) {
//       Swal.fire({
//         title: "الصور مطلوبة!",
//         text: "أضف صورة واحدة على الأقل للمنتج.",
//         icon: "warning",
//         confirmButtonText: "موافق",
//       });
//       return;
//     }

//     setLoading(true);
//     const apiUrl = isEdit
//       ? `${window.SERVERDATA}/${type}/${item._id}`
//       : `${window.SERVERDATA}/${type}`;

//     const method = isEdit ? "PUT" : "POST";

//     const formDataToSend = new FormData();
//     formDataToSend.append("name", formData.name);

//     if (type === "product") {
//       formDataToSend.append("categoryId", formData.category);
//       formDataToSend.append("description", formData.description);

//       // الصور الجديدة بتتبعت بنفس ترتيب ظهورها،
//       // و imageOrder بيقول للسيرفر الترتيب النهائي (القديم بالـ publicId، والجديد new:0 و new:1...)
//       let newIndex = 0;
//       const order = images.map((img) => {
//         if (img.kind === "old") return img.publicId;
//         formDataToSend.append("images", img.file);
//         return `new:${newIndex++}`;
//       });
//       formDataToSend.append("imageOrder", JSON.stringify(order));
//     } else if (formData.image) {
//       formDataToSend.append("image", formData.image);
//     }

//     try {
//       const res = await fetch(apiUrl, {
//         method,
//         headers: {
//           authorization: sessionStorage.getItem("adminPassword"),
//         },
//         body: formDataToSend,
//       });

//       if ([401, 403].includes(res.status)) {
//         Swal.fire({
//           title: "خطأ في كلمة المرور!",
//           text: `فشل في ${isEdit ? "تحديث" : "إضافة"} ال${
//             typeTranslations[type]
//           }، برجاء التأكد من كلمة المرور.`,
//           icon: "info",
//           confirmButtonText: "موافق",
//         });
//       } else if (res.status === 400) {
//         const body = await res.json().catch(() => ({}));
//         Swal.fire({
//           title: "خطأ في البيانات!",
//           text:
//             body.message ||
//             `يرجى التحقق من البيانات المُدخلة الخاصة بـال${typeTranslations[type]}.`,
//           icon: "warning",
//           confirmButtonText: "موافق",
//         });
//       } else if (!res.ok) {
//         Swal.fire({
//           title: "حدث خطأ!",
//           text: "حدث خطأ في السيرفر، يرجى المحاولة لاحقًا.",
//           icon: "error",
//           confirmButtonText: "موافق",
//         });
//       } else {
//         const saved = await res.json().catch(() => null);

//         // تنضيف روابط المعاينة المؤقتة
//         images.forEach(
//           (img) => img.kind === "new" && URL.revokeObjectURL(img.src),
//         );

//         if (!isEdit) {
//           setFormData({ name: "", description: "", category: "", image: null });
//           setImages([]);
//         } else if (type === "product" && saved) {
//           // بعد الحفظ كل الصور بقت على السيرفر، فنرجعها "قديمة"
//           // (عشان لو ضغط تحديث تاني ما تترفعش مرتين)
//           setImages(toOldImages(saved));
//         }

//         Swal.fire({
//           title: "تم بنجاح!",
//           text: `تم ${isEdit ? "تحديث" : "إضافته"} ال${
//             typeTranslations[type]
//           }   بنجاح.`,
//           icon: "success",
//           confirmButtonText: "موافق",
//         });
//       }
//     } catch (error) {
//       Swal.fire({
//         title: "حدث خطأ!",
//         text: error.message || "حدث خطأ غير متوقع، يرجى المحاولة لاحقًا.",
//         icon: "error",
//         confirmButtonText: "موافق",
//       });
//     }
//     setLoading(false);
//   };

//   return (
//     <>
//       {isOpen && <LoginModal onClose={() => setIsOpen(false)} />}
//       <NavbarAdmin setIsOpen={setIsOpen} />

//       <div className="w-full flex justify-center mt-10 mb-6 px-6 lg:px-20">
//         <form
//           className="bg-white rounded-lg shadow-lg p-8 w-full max-w-5xl"
//           onSubmit={handleSubmit}
//         >
//           <h2 className="text-2xl font-bold mb-6 text-center">
//             {isEdit
//               ? `تعديل ${typeTranslations[type]}`
//               : `إضافة ${typeTranslations[type]} `}
//           </h2>
//           <div className="mb-4">
//             <input
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               className="text-right placeholder:text-right p-2  w-full px-3 py-2 border border-blue-400 rounded outline-none focus:ring-2 focus:ring-blue-400"
//               type="text"
//               placeholder="أدخل الاسم"
//               required
//             />
//           </div>

//           {type === "product" && (
//             <>
//               <div className="mb-4">
//                 <select
//                   name="category"
//                   value={formData.category}
//                   onChange={handleChange}
//                   className="text-right placeholder:text-right p-2  w-full px-3 py-2 border border-blue-400 rounded outline-none focus:ring-2 focus:ring-blue-400"
//                   required
//                 >
//                   <option value="" disabled>
//                     أختر الفئة
//                   </option>
//                   {categories.length > 0 ? (
//                     categories.map((cat) => (
//                       <option key={cat._id} value={cat._id}>
//                         {cat.name}
//                       </option>
//                     ))
//                   ) : (
//                     <option disabled>تحميل...</option>
//                   )}
//                 </select>
//               </div>

//               <div className="mb-4">
//                 <textarea
//                   name="description"
//                   value={formData.description}
//                   onChange={handleChange}
//                   rows={4}
//                   maxLength={2000}
//                   className="text-right placeholder:text-right p-2 w-full px-3 py-2 border border-blue-400 rounded outline-none focus:ring-2 focus:ring-blue-400"
//                   placeholder="وصف المنتج (اختياري)"
//                 />
//               </div>
//             </>
//           )}

//           {/* 🖼️ رفع الصور */}
//           {type === "product" ? (
//             <MultiImageUpload
//               images={images}
//               onChange={setImages}
//               max={MAX_IMAGES}
//             />
//           ) : (
//             <ImageUpload
//               key={formData.image ? "has-image" : "no-image"}
//               previewx={formData.image}
//               onUpload={(file) => {
//                 setFormData((prev) => ({ ...prev, image: file }));
//               }}
//             />
//           )}

//           <button
//             className="flex justify-center items-center bg-blue-500 text-white p-2 rounded mt-5 w-full hover:bg-blue-600 transition disabled:bg-gray-500"
//             type="submit"
//             disabled={loading}
//           >
//             {loading && (
//               <div className="w-4 h-4 border-2 border-dashed border-white rounded-full animate-spin mr-3"></div>
//             )}
//             {isEdit ? "تحديث" : "إضافة"} {typeTranslations[type]}
//           </button>
//         </form>
//       </div>
//     </>
//   );
// }
import { useLocation, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ImageUpload from "../components/uploadImage";
import MultiImageUpload from "../components/MultiImageUpload";
import Swal from "sweetalert2";
import NavbarAdmin from "../components/NavbarAdmin";
import LoginModal from "../components/Login";

const MAX_IMAGES = 8; // لازم يساوي MAX_IMAGES في ProductController
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // فيرسال بيرفض أي طلب أكبر من ~4.5 ميجا

// بتحوّل صور المنتج اللي جاية من السيرفر لشكل القائمة بتاعة المكوّن
function toOldImages(product) {
  const list = product?.images?.length
    ? product.images
    : product?.imageUrl
      ? [{ url: product.imageUrl, publicId: product.publicId }] // منتج قديم قبل التحديث
      : [];
  return list.map((img) => ({
    key: `old-${img.publicId}`,
    kind: "old",
    src: img.url,
    publicId: img.publicId,
  }));
}

export default function Form() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { type } = useParams();
  const location = useLocation();
  const { item } = location.state || {};
  const isEdit = !!item;

  const typeTranslations = {
    product: "منتج",
    category: "فئة",
  };

  const [formData, setFormData] = useState({
    name: item?.name || "",
    description: item?.description || "",
    category: item?.categoryId?._id || "",
    image: item?.imageUrl || null, // للفئات بس
  });

  // صور المنتج (للمنتجات بس)
  const [images, setImages] = useState(() =>
    type === "product" ? toOldImages(item) : [],
  );

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (type === "product") {
      fetch(`${window.SERVERDATA}/category`)
        .then((res) => res.json())
        .then((data) => setCategories(data))
        .catch((err) => {
          Swal.fire({
            title: "حدث خطأ!",
            text: err.message,
            icon: "error",
            confirmButtonText: "OK",
          });
        });
    }
  }, [type]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (type === "product" && images.length === 0) {
      Swal.fire({
        title: "الصور مطلوبة!",
        text: "أضف صورة واحدة على الأقل للمنتج.",
        icon: "warning",
        confirmButtonText: "موافق",
      });
      return;
    }

    const newBytes = images
      .filter((img) => img.kind === "new")
      .reduce((sum, img) => sum + img.file.size, 0);
    if (newBytes > MAX_UPLOAD_BYTES) {
      Swal.fire({
        title: "حجم الصور كبير!",
        text: `حجم الصور الجديدة ${(newBytes / 1048576).toFixed(
          1,
        )} ميجا، والحد المسموح 4 ميجا في المرة. احفظ المنتج بجزء من الصور، وبعدين افتحه بالتعديل وضيف الباقي.`,
        icon: "warning",
        confirmButtonText: "موافق",
      });
      return;
    }

    setLoading(true);
    const apiUrl = isEdit
      ? `${window.SERVERDATA}/${type}/${item._id}`
      : `${window.SERVERDATA}/${type}`;

    const method = isEdit ? "PUT" : "POST";

    const formDataToSend = new FormData();
    formDataToSend.append("name", formData.name);

    if (type === "product") {
      formDataToSend.append("categoryId", formData.category);
      formDataToSend.append("description", formData.description);

      // الصور الجديدة بتتبعت بنفس ترتيب ظهورها،
      // و imageOrder بيقول للسيرفر الترتيب النهائي (القديم بالـ publicId، والجديد new:0 و new:1...)
      let newIndex = 0;
      const order = images.map((img) => {
        if (img.kind === "old") return img.publicId;
        formDataToSend.append("images", img.file);
        return `new:${newIndex++}`;
      });
      formDataToSend.append("imageOrder", JSON.stringify(order));
    } else if (formData.image) {
      formDataToSend.append("image", formData.image);
    }

    try {
      const res = await fetch(apiUrl, {
        method,
        headers: {
          authorization: sessionStorage.getItem("adminPassword"),
        },
        body: formDataToSend,
      });

      if ([401, 403].includes(res.status)) {
        Swal.fire({
          title: "خطأ في كلمة المرور!",
          text: `فشل في ${isEdit ? "تحديث" : "إضافة"} ال${
            typeTranslations[type]
          }، برجاء التأكد من كلمة المرور.`,
          icon: "info",
          confirmButtonText: "موافق",
        });
      } else if (res.status === 400) {
        const body = await res.json().catch(() => ({}));
        Swal.fire({
          title: "خطأ في البيانات!",
          text:
            body.message ||
            `يرجى التحقق من البيانات المُدخلة الخاصة بـال${typeTranslations[type]}.`,
          icon: "warning",
          confirmButtonText: "موافق",
        });
      } else if (!res.ok) {
        Swal.fire({
          title: "حدث خطأ!",
          text: "حدث خطأ في السيرفر، يرجى المحاولة لاحقًا.",
          icon: "error",
          confirmButtonText: "موافق",
        });
      } else {
        const saved = await res.json().catch(() => null);

        // تنضيف روابط المعاينة المؤقتة
        images.forEach(
          (img) => img.kind === "new" && URL.revokeObjectURL(img.src),
        );

        if (!isEdit) {
          setFormData({ name: "", description: "", category: "", image: null });
          setImages([]);
        } else if (type === "product" && saved) {
          // بعد الحفظ كل الصور بقت على السيرفر، فنرجعها "قديمة"
          // (عشان لو ضغط تحديث تاني ما تترفعش مرتين)
          setImages(toOldImages(saved));
        }

        Swal.fire({
          title: "تم بنجاح!",
          text: `تم ${isEdit ? "تحديث" : "إضافته"} ال${
            typeTranslations[type]
          }   بنجاح.`,
          icon: "success",
          confirmButtonText: "موافق",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "حدث خطأ!",
        text: error.message || "حدث خطأ غير متوقع، يرجى المحاولة لاحقًا.",
        icon: "error",
        confirmButtonText: "موافق",
      });
    }
    setLoading(false);
  };

  return (
    <>
      {isOpen && <LoginModal onClose={() => setIsOpen(false)} />}
      <NavbarAdmin setIsOpen={setIsOpen} />

      <div className="w-full flex justify-center mt-10 mb-6 px-6 lg:px-20">
        <form
          className="bg-white rounded-lg shadow-lg p-8 w-full max-w-5xl"
          onSubmit={handleSubmit}
        >
          <h2 className="text-2xl font-bold mb-6 text-center">
            {isEdit
              ? `تعديل ${typeTranslations[type]}`
              : `إضافة ${typeTranslations[type]} `}
          </h2>
          <div className="mb-4">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="text-right placeholder:text-right p-2  w-full px-3 py-2 border border-blue-400 rounded outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              placeholder="أدخل الاسم"
              required
            />
          </div>

          {type === "product" && (
            <>
              <div className="mb-4">
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="text-right placeholder:text-right p-2  w-full px-3 py-2 border border-blue-400 rounded outline-none focus:ring-2 focus:ring-blue-400"
                  required
                >
                  <option value="" disabled>
                    أختر الفئة
                  </option>
                  {categories.length > 0 ? (
                    categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.name}
                      </option>
                    ))
                  ) : (
                    <option disabled>تحميل...</option>
                  )}
                </select>
              </div>

              <div className="mb-4">
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  maxLength={2000}
                  className="text-right placeholder:text-right p-2 w-full px-3 py-2 border border-blue-400 rounded outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="وصف المنتج (اختياري)"
                />
              </div>
            </>
          )}

          {/* 🖼️ رفع الصور */}
          {type === "product" ? (
            <MultiImageUpload
              images={images}
              onChange={setImages}
              max={MAX_IMAGES}
            />
          ) : (
            <ImageUpload
              key={formData.image ? "has-image" : "no-image"}
              previewx={formData.image}
              onUpload={(file) => {
                setFormData((prev) => ({ ...prev, image: file }));
              }}
            />
          )}

          <button
            className="flex justify-center items-center bg-blue-500 text-white p-2 rounded mt-5 w-full hover:bg-blue-600 transition disabled:bg-gray-500"
            type="submit"
            disabled={loading}
          >
            {loading && (
              <div className="w-4 h-4 border-2 border-dashed border-white rounded-full animate-spin mr-3"></div>
            )}
            {isEdit ? "تحديث" : "إضافة"} {typeTranslations[type]}
          </button>
        </form>
      </div>
    </>
  );
}
