import axios, { type AxiosError } from "axios";
import { errorResponseSchema, type ErrorResponse } from "./schemas";
import { obterInstanciaSalva, obterUrlApiInstancia } from "@/lib/instancia";

export const api = axios.create({
	baseURL: obterUrlApiInstancia(obterInstanciaSalva()),
	headers: {
		"Content-Type": "application/json",
	},
});

api.interceptors.request.use((config) => {
	config.baseURL = obterUrlApiInstancia(obterInstanciaSalva());
	return config;
});

api.interceptors.response.use(
	(response) => response,
	(error: AxiosError<ErrorResponse>) => {
		if (error.response?.data) {
			const parseResult = errorResponseSchema.safeParse(error.response.data);

			if (parseResult.success) {
				error.message = parseResult.data.message;
			}
		}
		return Promise.reject(error);
	}
);
