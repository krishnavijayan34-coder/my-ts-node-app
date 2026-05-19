import express from "express";
import userRoutes from "./routes/UserRoutes";

const app = express();
const PORT = 3000;

app.use(express.json());


app.use("/api/users", userRoutes);


app.use((err: Error, req: any, res: any, next: any) => {
  console.log(err.message);

  res.status(500).json({
    message: "Something went wrong"
  });
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});