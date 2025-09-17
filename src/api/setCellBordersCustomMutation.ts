import CustomMutationResult from "fontoxml-base-flow/src/CustomMutationResult.js";
import blueprintQuery from "fontoxml-blueprints/src/blueprintQuery.js";

import { OperationStepData } from "fontoxml-operations/src/types.js";
import Blueprint from "fontoxml-blueprints/src/Blueprint.js";
import { Format } from "fontoxml-schema-experience/src/format.js";
import BlueprintSelection from "fontoxml-blueprints/src/BlueprintSelection.js";
import xq from "fontoxml-selectors/src/xq.js";
import evaluateXPathToString from "fontoxml-selectors/src/evaluateXPathToString.js";
import domInfo from "fontoxml-dom-utils/src/domInfo";
import { TableCellBordersByCellNodeId } from "fontoxml-table-flow/src/types";
import parseStyleAttribute from "./parseStyleAttribute";
import serializeStyleAttribute from "./serializeStyleAttribute";

enum BorderWidths {
	borderTop = "border-top-width",
	borderRight = "border-right-width",
	borderBottom = "border-bottom-width",
	borderLeft = "border-left-width",
};

enum BorderStyles {
	borderTop = "border-top-style",
	borderRight = "border-right-style",
	borderBottom = "border-bottom-style",
	borderLeft = "border-left-style",
};

export default function setCellBordersCustomMutation(
	argument: OperationStepData & {
		borderWidth?: string;
		borderStyle?: string | null;
		bordersByCellNodeId: TableCellBordersByCellNodeId;
	},
	blueprint: Blueprint,
	_format: Format,
	_selection: BlueprintSelection
): CustomMutationResult {
	if (
		!argument.bordersByCellNodeId ||
		(argument.borderStyle === undefined &&
		argument.borderWidth === undefined)
	) {
		return CustomMutationResult.notAllowed();
	}

	let hasChange = false;

	for (const [cellNodeId, borders] of Object.entries(argument.bordersByCellNodeId)) {
		const cellNode = blueprint.lookup(cellNodeId);
		if (!cellNode || !blueprintQuery.isInDocument(blueprint, cellNode) || !domInfo.isElement(cellNode)) {
			return CustomMutationResult.notAllowed();
		}

		const cellStylesStr = evaluateXPathToString(
			xq`@style`,
			cellNode,
			blueprint
		);
		const cellStyles = parseStyleAttribute(cellStylesStr);

		// Serialize the current styles for comparison
		const currentStyleStr = serializeStyleAttribute(cellStyles);

		const newStyles = { ...cellStyles };
		if (argument.borderStyle !== undefined) {
			newStyles[BorderStyles.borderTop] = borders.borderTop ? argument.borderStyle : cellStyles[BorderStyles.borderTop];
			newStyles[BorderStyles.borderRight] = borders.borderRight ? argument.borderStyle : cellStyles[BorderStyles.borderRight];
			newStyles[BorderStyles.borderBottom] = borders.borderBottom ? argument.borderStyle : cellStyles[BorderStyles.borderBottom];
			newStyles[BorderStyles.borderLeft] = borders.borderLeft ? argument.borderStyle : cellStyles[BorderStyles.borderLeft];
		}

		if (argument.borderWidth !== undefined) {
			newStyles[BorderWidths.borderTop] = borders.borderTop ? argument.borderWidth : cellStyles[BorderWidths.borderTop];
			newStyles[BorderWidths.borderRight] = borders.borderRight ? argument.borderWidth : cellStyles[BorderWidths.borderRight];
			newStyles[BorderWidths.borderBottom] = borders.borderBottom ? argument.borderWidth : cellStyles[BorderWidths.borderBottom];
			newStyles[BorderWidths.borderLeft] = borders.borderLeft ? argument.borderWidth : cellStyles[BorderWidths.borderLeft];
		}

		// Serialize the new styles for comparison
		const newStyleStr = serializeStyleAttribute(newStyles);

		if (currentStyleStr == newStyleStr) {
			continue;
		}

		hasChange = true;

		if (newStyleStr) {
			blueprint.setAttribute(cellNode, "style", newStyleStr);
		} else {
			// All styles have been removed, and that was the only style on the attribute
			blueprint.removeAttribute(cellNode, "style");
		}
	}

	// If there is no change, we return not allowed but with active set to true, so the button stays active
	return hasChange
		? CustomMutationResult.ok()
		: CustomMutationResult.notAllowed().setActive();
}
