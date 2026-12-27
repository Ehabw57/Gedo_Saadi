import { useRef } from "react";

// كل عنصر في القائمة:
// { key, kind: "old" | "new", src, publicId?, file? }
// "old" = صورة موجودة على السيرفر، "new" = ملف لسه هيترفع.
// أول عنصر في القائمة = صورة كارد المنتج (الغلاف).
export default function MultiImageUpload({ images, onChange, max = 8 }) {
  const inputRef = useRef(null);

  const addFiles = (fileList) => {
    const room = max - images.length;
    const files = Array.from(fileList)
      .filter((f) => f.type.startsWith("image/"))
      .slice(0, Math.max(room, 0));
    if (files.length === 0) return;

    const added = files.map((file) => ({
      key: `new-${file.name}-${file.size}-${Math.random().toString(36).slice(2)}`,
      kind: "new",
      src: URL.createObjectURL(file),
      file,
    }));
    onChange([...images, ...added]);
  };

  const handleFileChange = (e) => {
    addFiles(e.target.files);
    e.target.value = ""; // عشان نقدر نختار نفس الملف تاني
  };

  const handleDrop = (e) => {
    e.preventDefault();
    addFiles(e.dataTransfer.files);
  };

  const remove = (index) => {
    const target = images[index];
    if (target.kind === "new") URL.revokeObjectURL(target.src);
    onChange(images.filter((_, i) => i !== index));
  };

  const makeCover = (index) => {
    const next = [...images];
    const [picked] = next.splice(index, 1);
    onChange([picked, ...next]);
  };

  const canAdd = images.length < max;

  return (
    <div className="w-full">
      <label className="text-right block text-sm font-medium text-gray-700 mb-2">
        الصور ({images.length}/{max}) — أول صورة هي اللي بتظهر في كارد المنتج
      </label>

      <div
        className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-400 transition"
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {images.map((img, index) => (
            <div
              key={img.key}
              className={`relative rounded-lg overflow-hidden border-2 ${
                index === 0 ? "border-yellow-400" : "border-gray-200"
              }`}
            >
              <img
                src={img.src}
                alt={`صورة ${index + 1}`}
                className="w-full aspect-square object-cover"
              />

              {index === 0 && (
                <span className="absolute top-1 right-1 bg-yellow-400 text-black text-xs font-bold px-2 py-0.5 rounded">
                  الغلاف
                </span>
              )}

              <div className="absolute bottom-0 inset-x-0 flex gap-1 p-1 bg-black/50">
                {index !== 0 && (
                  <button
                    type="button"
                    onClick={() => makeCover(index)}
                    className="flex-1 bg-white text-xs py-1 rounded hover:bg-yellow-300 transition"
                  >
                    اجعلها الغلاف
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="flex-1 bg-red-500 text-white text-xs py-1 rounded hover:bg-red-600 transition"
                >
                  إزالة
                </button>
              </div>
            </div>
          ))}

          {canAdd && (
            <button
              type="button"
              onClick={() => inputRef.current.click()}
              className="aspect-square flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 text-gray-500 hover:border-blue-400 hover:text-blue-600 transition"
            >
              <span className="text-3xl leading-none">+</span>
              <span className="text-sm mt-1">إضافة صور</span>
            </button>
          )}
        </div>

        <p className="mt-3 text-xs text-gray-500 text-center">
          تقدر تختار أكتر من صورة مرة واحدة أو تسحبهم وتفلتهم هنا
        </p>

        <input
          type="file"
          accept="image/*"
          multiple
          ref={inputRef}
          className="hidden"
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
}
