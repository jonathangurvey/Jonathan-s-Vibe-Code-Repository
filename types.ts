export interface Evaluation {
  summary: string;
  score: number;
  pros: string[];
  cons: string[];
}

export interface Location {
  lat: number;
  lng: number;
}
