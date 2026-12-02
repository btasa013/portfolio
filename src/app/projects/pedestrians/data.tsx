import { getPath } from "@/scripts/path";

export const TITLE = "Pedestrian System";
export const SLUG = "pedestrians";

export const TEAM = [
  { name: "Daniel Sarin", roles: "Programmer" },
  { name: "Jonne Soininen", roles: "Programmer (Left)" }
];

export const DESCRIPTION = `
[This page is WIP]

This project was initially developed as a part of an intership with the GameTech Kymenlaakso initiative. The goal of the internship was to
create a working and scalable pedestrian system.
`;

export const ASSETS_PATH = getPath(`assets/${SLUG}/`);
export function asset(name: string): string {
  return ASSETS_PATH + name;
}