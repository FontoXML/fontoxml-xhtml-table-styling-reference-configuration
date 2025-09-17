import addCustomMutation from "fontoxml-base-flow/src/addCustomMutation";
import setCellBackgroundColorCustomMutation from "./api/setCellBackgroundColorCustomMutation";
import setCellBordersCustomMutation from "./api/setCellBordersCustomMutation";

export default function install(): void {
	addCustomMutation('setCellBackgroundColor', setCellBackgroundColorCustomMutation);
	addCustomMutation('setCellBorders', setCellBordersCustomMutation);
}