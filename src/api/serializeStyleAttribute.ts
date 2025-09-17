import { CellStyles } from "./type";

/**
 * Serializes a map of CSS properties and values into a style attribute string.
 * @param styles A map of CSS properties and their values.
 * @returns A style attribute string.
 */
export default function serializeStyleAttribute(styles: CellStyles): string {
	return (
		Object.entries(styles)
			// Filter out styles set to null or undefined so they are removed from the styles attribute
			.filter(([_, value]) => value !== null && value !== undefined)
			.map(([key, value]) => `${key}: ${value}`)
			// Sort to have a stable order for comparison
			.sort()
			.join("; ")
	);
}