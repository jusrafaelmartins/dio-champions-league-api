import type { PlayerModel } from "../models/player-model";
import type { StatisticsModel } from "../models/statistics-model";
import * as PlayerRepostory from "../repositories/players-repository";
import * as HttpResponse from "../utils/http-helper";

export const getPlayerService = async () => {
	const data = await PlayerRepostory.findAllPlayers();
	if (data) {
		return HttpResponse.ok(data);
	}
	return HttpResponse.noContent();
};

export const getPlayerByIdService = async (id: number) => {
	const data = await PlayerRepostory.findPlayerById(id);
	if (data) {
		return HttpResponse.ok(data);
	}
	return HttpResponse.noContent();
};

export const createPlayerService = async (player: PlayerModel) => {
	if (Object.keys(player).length !== 0) {
		await PlayerRepostory.insertPlayer(player);
		return HttpResponse.created();
	}
	return HttpResponse.badRequest();
};

export const deletePlayerService = async (id: number) => {
	const isDeleted = await PlayerRepostory.deleteOnePlayer(id);
	if (isDeleted) {
		return HttpResponse.ok({ message: "deleted" });
	}
	return HttpResponse.badRequest();
};

export const updatePlayerService = async (
	id: number,
	statistics: StatisticsModel,
) => {
	const data = await PlayerRepostory.findAndModifyPlayer(id, statistics);
	if (Object.keys(data).length === 0) {
		return HttpResponse.badRequest();
	}
	return HttpResponse.ok(data);
};
