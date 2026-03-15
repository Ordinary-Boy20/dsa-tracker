const app = require("./app");
const connectionDB = require("./config/db");

connectionDB();


app.listen(3000, () => {
    console.log("Server running on port 3000");
})