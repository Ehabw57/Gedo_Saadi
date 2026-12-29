// const express = require("express");
// const mongoose = require("mongoose");
// const dotenv = require("dotenv");
// const cors = require("cors");
// const ProductRouter = require("../Routes/ProductRoute");
// const CategoryRouter = require("../Routes/CategoryRoute");
// const viewRoutes = require("../Routes/viewRoutes");
// const path = require("path");
// const fs = require("fs");
// const serverless = require("serverless-http");

// dotenv.config();

// const app = express();

// const DBURL = process.env.DBURL;
// mongoose
//   .connect(DBURL)
//   .then(() => console.log("MongoDB connected"))
//   .catch((err) => console.log(err));

// const { engine } = require("express-handlebars");
// // const indexPath = path.join(__dirname, "../public/index.html");
// // let indexHTML = fs.readFileSync(indexPath, "utf-8");
// const indexPath = path.join(__dirname, "../public/index.html");
// let indexHTML = "";
// if (fs.existsSync(indexPath)) {
//   indexHTML = fs.readFileSync(indexPath, "utf-8");
// }
// app.engine(
//   "hbs",
//   engine({
//     extname: ".hbs",
//     defaultLayout: "main",
//     layoutsDir: path.join(__dirname, "../views/layouts"),
//     partialsDir: path.join(__dirname, "../views/partial"),
//   }),
// );
// app.set("view engine", "hbs");
// app.set("views", path.join(__dirname, "../views"));
// app.use(express.json());
// app.use(cors());
// app.use("/", viewRoutes);
// app.use(express.static(path.join(__dirname, "../public")));
// app.use("/product", ProductRouter);
// app.use("/category", CategoryRouter);

// // app.get("/admin", (req, res) => {
// //   console.log("Admin route accessed");
// //   const updatedIndex = indexHTML.replace(
// //     "__SERVERDATA__",
// //     `"${process.env.APIURL}"`,
// //   );
// //   res.send(updatedIndex);
// // });
// app.get("/admin", (req, res) => {
//   console.log("Admin route accessed");
//   if (indexHTML) {
//     const updatedIndex = indexHTML.replace(
//       "__SERVERDATA__",
//       `"${process.env.APIURL}"`,
//     );
//     res.send(updatedIndex);
//   } else {
//     res.status(503).json({
//       error: "Admin dashboard not available",
//       message: "Please build the client first: cd client && npm run build",
//     });
//   }
// });
// module.exports = app;
// module.exports.handler = serverless(app);

// لازم dotenv يتحمل الأول، عشان أي ملف بعده يقرا إعداداته من .env (محليًا)
// على فيرسال القيم بتيجي من Environment Variables
const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const serverless = require("serverless-http");
const { engine } = require("express-handlebars");

const ProductRouter = require("../Routes/ProductRoute");
const CategoryRouter = require("../Routes/CategoryRoute");
const viewRoutes = require("../Routes/viewRoutes");

const app = express();

const DBURL = process.env.DBURL || "mongodb://localhost:27017/testDb";
mongoose
  .connect(DBURL)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

/* ---------- محرك القوالب (الموقع بتاع اليوزر) ---------- */
app.engine(
  "hbs",
  engine({
    extname: ".hbs",
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "../views/layouts"),
    partialsDir: path.join(__dirname, "../views/partial"),
  }),
);
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "../views"));

/* ---------- الأدمن (React) ---------- */
const PUBLIC_DIR = path.join(__dirname, "../public");
const ADMIN_INDEX = path.join(__dirname, "../public/index.html");

// عنوان الـAPI اللي الأدمن بيكلمه. لو APIURL مش متحط بنستخدم "/api" (نفس الدومين)
// وده الأفضل على فيرسال لأنه مش بيتأثر لما الدومين يتغير.
const API_URL = process.env.APIURL
  ? `${process.env.APIURL.replace(/\/+$/, "")}/api`
  : "/api";

// بنقرا index.html ونبدّل العلامة __SERVERDATA__ في الذاكرة بس (من غير ما نكتب على الملف)
function sendAdmin(req, res) {
  fs.readFile(ADMIN_INDEX, "utf-8", (err, html) => {
    if (err) {
      return res.status(503).json({
        error: "Admin dashboard not available",
        message: "Please build the client first: cd client && npm run build",
      });
    }
    res
      .type("html")
      .send(html.replace(/__SERVERDATA__/g, JSON.stringify(API_URL)));
  });
}

/* ---------- الميدلوير والراوتس (الترتيب مهم) ---------- */
app.use(cors());
app.use(express.json());

// 1) الـAPI
app.use("/api/product", ProductRouter);
app.use("/api/category", CategoryRouter);

// 2) الأدمن على /admin (ملفاته + أي صفحة داخلية ترجع index.html)
app.use("/admin", express.static(PUBLIC_DIR, { index: false }));
app.get(/^\/admin(\/.*)?$/, sendAdmin);

// 3) الملفات العامة للموقع (css, images). على فيرسال بتتقدم من vercel.json مباشرة
app.use(express.static(PUBLIC_DIR, { index: false }));

// 4) موقع اليوزر على / (آخر حاجة، وفيه صفحة 404 في آخره)
app.use("/", viewRoutes);

module.exports = app;
module.exports.handler = serverless(app);
