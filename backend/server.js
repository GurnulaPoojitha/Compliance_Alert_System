/*const express = require("express");
const cors = require("cors");
require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/activity", require("./routes/activity"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api/policy", require("./routes/policy"));
// app.use("/activity", require("./routes/activity"));
// app.use("/admin", require("./routes/admin"));


app.listen(5000, () => console.log("Backend running on port 5000"));
*/
const express = require("express");
const cors = require("cors");
require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

function safeUse(path, routeFile) {
  const r = require(routeFile);
  console.log(path, "TYPE:", typeof r);
  app.use(path, r);
}

safeUse("/api/auth", "./routes/auth");
safeUse("/api/activity", "./routes/activity");
safeUse("/api/admin", "./routes/admin");
safeUse("/api/policy", "./routes/policy");

app.listen(5000, () => console.log("Backend running on port 5000"));
