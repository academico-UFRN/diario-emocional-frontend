import type { InstanciaApi } from "@/lib/instancia";

export interface ChatMessage {
    id: string;
    papel: "USER" | "IA";
    criadoEm: string;
    conteudo: string;
}

export interface ChatResponse {
    id: string;
    titulo: string;
    mensagens: ChatMessage[];
    modelo: string;
    pergunta?: string | null;
    concluiu?: boolean;
    instancia: InstanciaApi | null;
}

export interface ChatRequest {
    mensagem: string;
}

export interface CriarChatRequest extends ChatRequest {
    instancia: InstanciaApi;
}

export interface ChatResumoResponse {
    id: string;
    titulo: string;
}

