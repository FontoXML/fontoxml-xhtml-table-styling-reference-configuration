import { CellStyles } from "./type";

/**
 * Parses a style attribute string into a map of CSS properties and values.
 * 
 * @param styleAttribute The style attribute string to be parsed.
 * @returns A map of CSS properties and their values.
 */
export default function parseStyleAttribute(styleAttribute: string): CellStyles {
	const styles: CellStyles = {};
	styleAttribute.split(";").forEach((style) => {
		const [key, value] = style.split(":").map((s) => s.trim());
		if (key && value) {
			styles[key as keyof CellStyles] = value;
		}
	});
	return styles;
}