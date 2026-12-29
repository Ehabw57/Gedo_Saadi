// const express = require("express");
// const mongoose = require("mongoose");
// const dotenv = require("dotenv");
// const cors = require("cors");
// const ProductRouter = require("./Routes/ProductRoute");
// const CategoryRouter = require("./Routes/CategoryRoute");
// const PORT = process.env.PORT || 3000;
// const DBURL = process.env.DBURL || "mongodb://localhost:27017/testDb";
// const app = express();
// const viewRoutes = require("./Routes/viewRoutes");
// const path = require("path");
// const fs = require("fs");
// mongoose
//   .connect(DBURL)
//   .then(() => console.log("MongoDB connected"))
//   .catch((err) => console.log(err));

// dotenv.config();
// const { engine } = require("express-handlebars");
// const index = fs.readFileSync("./public/index.html", "utf-8");
// const updatedIndex = index.replace("__SERVERDATA__", `"${process.env.APIURL}"`);
// fs.writeFileSync("./public/index.html", updatedIndex, "utf-8");

// app.engine(
//   "hbs",
//   engine({
//     extname: ".hbs",
//     defaultLayout: "main",
//     layoutsDir: path.join(__dirname, "views", "layouts"),
//     partialsDir: path.join(__dirname, "views", "partial"),
//   }),
// );
// app.set("view engine", "hbs");
// app.set("views", path.join(__dirname, "views"));
// app.use(express.static(path.join(__dirname, "public")));
// app.use(express.json());
// app.use(cors());
// app.use("/product", ProductRouter);
// app.use("/category", CategoryRouter);
// app.use("/view", viewRoutes);

// app.get("/", (req, res) => {
//   try {
//     res.sendFile(path.join(__dirname, "..", "dist", "index.html"));
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// });

// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });

// لازم dotenv يتحمل الأول، عشان أي ملف بعده يقرا PORT و DBURL وإعدادات كلاوديناري من .env

// const dotenv = require("dotenv");
// dotenv.config();

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const path = require("path");
// const fs = require("fs");
// const { engine } = require("express-handlebars");

// const ProductRouter = require("./Routes/ProductRoute");
// const CategoryRouter = require("./Routes/CategoryRoute");
// const viewRoutes = require("./Routes/viewRoutes");

// const PORT = process.env.PORT || 3000;
// const DBURL = process.env.DBURL || "mongodb://localhost:27017/testDb";

// const app = express();

// mongoose
//   .connect(DBURL)
//   .then(() => console.log("MongoDB connected"))
//   .catch((err) => console.log(err));

// /* ---------- محرك القوالب (الموقع بتاع اليوزر) ---------- */
// app.engine(
//   "hbs",
//   engine({
//     extname: ".hbs",
//     defaultLayout: "main",
//     layoutsDir: path.join(__dirname, "views", "layouts"),
//     partialsDir: path.join(__dirname, "views", "partial"),
//   }),
// );
// app.set("view engine", "hbs");
// app.set("views", path.join(__dirname, "views"));

// /* ---------- الأدمن (React) ---------- */
// const PUBLIC_DIR = path.join(__dirname, "public");
// const ADMIN_INDEX = path.join(PUBLIC_DIR, "index.html");

// // عنوان الـAPI اللي الأدمن بيكلمه. الـAPI دلوقتي تحت /api
// const API_URL = process.env.APIURL
//   ? `${process.env.APIURL.replace(/\/+$/, "")}/api`
//   : "/api";

// // بنقرا index.html كل مرة ونبدّل العلامة __SERVERDATA__ في الذاكرة بس
// // (من غير ما نكتب على الملف، فالعلامة تفضل موجودة وتقدر تغيّر APIURL في أي وقت)
// function sendAdmin(req, res) {
//   fs.readFile(ADMIN_INDEX, "utf-8", (err, html) => {
//     if (err) return res.status(500).send("Admin build not found");
//     res
//       .type("html")
//       .send(html.replace(/__SERVERDATA__/g, JSON.stringify(API_URL)));
//   });
// }

// /* ---------- الميدلوير والراوتس (الترتيب مهم) ---------- */
// app.use(cors());
// app.use(express.json());

// // 1) الـAPI
// app.use("/api/product", ProductRouter);
// app.use("/api/category", CategoryRouter);

// // 2) الأدمن على /admin (ملفاته + أي صفحة داخلية ترجع index.html)
// app.use("/admin", express.static(PUBLIC_DIR, { index: false }));
// app.get(/^\/admin(\/.*)?$/, sendAdmin);

// // 3) الملفات العامة للموقع (css, images) — index:false عشان "/" ما يفتحش الأدمن
// app.use(express.static(PUBLIC_DIR, { index: false }));

// // 4) موقع اليوزر على / (آخر حاجة، وفيه صفحة 404 في آخره)
// app.use("/", viewRoutes);

// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });
// تشغيل محلي بس. التطبيق الحقيقي في api/server.js (وده اللي فيرسال بيشغّله)
const app = require("./api/server");

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Running locally on port ${PORT}`));
