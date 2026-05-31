require ('dotenv').config();

const express = require ('express');
const cors = require ('cors');
const PORT = process.env.PORT;
const app = express();

const connectDB = require ('./database/connectDB');
const RequestLogger = require ('./middlewares/logger')
const errorhandler = require ('./middlewares/errorHandler')
const ArticleRoutes = require ('./routes/article.routes')
const UserRoutes = require ('./routes/user.route');
const router = express.Router;

connectDB();

app.use(express.json());
app.use(cors('*'));
app.use(ArticleRoutes);
app.use(RequestLogger);
app.use(errorhandler);
app.use( UserRoutes);

app.listen(PORT, () => {
    console.log (`Server is listening on Port ${PORT}`);
});
