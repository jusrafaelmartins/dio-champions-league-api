//import cors from "cors";
import express from "express";
import router from "./routes";

function createApp() {
	const app = express();

	app.use(express.json());
	app.use("/api", router);

	/*const corsOptions = {
		origin: ["http://felipao.sistem.com", "http://gov.br"],
		methods: ["GET", "POST", "DELETE", "PATCH"],
	};

	app.use(cors(corsOptions));*/

	return app;
}

export default createApp;
