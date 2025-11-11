const express = require("express");
const app = express();
const dotenv = require("dotenv");
const path = require("path");
const keep_alive = require("./keep_alive");

const tweetRouter = require("./routes/tweetRouter");

dotenv.config({ path: path.join(__dirname, '../.env') });

const port = process.env.PORT || 3000;

app.use("/tweeter", tweetRouter);

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});