import type { Request, Response } from "express";
import type { StatisticsModel } from "../models/statistics-model";
import * as service from "../services/players-service";

export const getPlayer = async (_req: Request, res: Response) => {
	const httpResponse = await service.getPlayerService();
	res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getPlayerById = async (req: Request, res: Response) => {
	const id = parseInt(req.params.id, 10);
	const httpResponse = await service.getPlayerByIdService(id);
	res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const postPlayer = async (req: Request, res: Response) => {
	const bodyValue = req.body;
	const httpResponse = await service.createPlayerService(bodyValue);

	if (httpResponse) {
		res.status(httpResponse.statusCode).json(httpResponse.body);
	}
};

export const deletePlayer = async (req: Request, res: Response) => {
	const id = parseInt(req.params.id, 10);
	const httpResponse = await service.deletePlayerService(id);

	res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const updatePlayer = async (req: Request, res: Response) => {
	const id = parseInt(req.params.id, 10);
	const bodyValue: StatisticsModel = req.body;
	const httpResponse = await service.updatePlayerService(id, bodyValue);
	res.status(httpResponse.statusCode).json(httpResponse.body);
};
