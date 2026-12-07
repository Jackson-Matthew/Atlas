import Express = require("express");
import cors = require("cors");
import { config } from "dotenv";
import https = require("https");

const app = Express();

app.use(cors());
app.use(Express.json());

app.get('/api/health', (req, res) => {
    res.status(200).send('OK');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

config();
