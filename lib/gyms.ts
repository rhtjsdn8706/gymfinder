import gymsData from "@/data/gyms.json";
import { Gym } from "./types";

export function getAllGyms(): Gym[] {
  return gymsData as Gym[];
}

export function getGymById(id: string): Gym | undefined {
  return (gymsData as Gym[]).find((gym) => gym.id === id);
}

export function getAllGymIds(): string[] {
  return (gymsData as Gym[]).map((gym) => gym.id);
}
