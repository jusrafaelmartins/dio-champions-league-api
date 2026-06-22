import type { PlayerModel } from "../models/player-model";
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

export const createPlayerService = async (player: Omit<PlayerModel, "id">) => {
	if (Object.keys(player).length !== 0) {
		const created = await PlayerRepostory.insertPlayer(player);
		return HttpResponse.created(created);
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
	data: Partial<PlayerModel>,
) => {
	if (!data || Object.keys(data).length === 0) {
		return HttpResponse.badRequest();
	}
	const updated = await PlayerRepostory.findAndModifyPlayer(id, data);
	if (!updated) {
		return HttpResponse.badRequest();
	}
	return HttpResponse.ok(updated);
};
