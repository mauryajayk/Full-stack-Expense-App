const express =
  require("express");

const cors =
  require("cors");

const sequelize =
  require("./config/database");

const expenseRoutes =
  require(
    "./routes/expenseRoutes"
  );

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static("public"));

app.use(expenseRoutes);

sequelize
  .sync()
  .then(() => {
    console.log(
      "Database Synced"
    );

    app.listen(3000, () => {
      console.log(
        "Server running on port 3000"
      );
    });
  })
  .catch((err) => {
    console.log(err);
  });