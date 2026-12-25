import { Evento } from "./Evento";

export interface Lote {
  id: number;
  nome: string;
  preco: number;
  dataInicio?: string | null;
  dataFim?: string | null;
  quantidade: number;
  eventoId: number;
  evento: Evento;
}
