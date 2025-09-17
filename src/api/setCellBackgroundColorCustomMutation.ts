import CustomMutationResult from "fontoxml-base-flow/src/CustomMutationResult.js";
import blueprintQuery from "fontoxml-blueprints/src/blueprintQuery.js";

import { OperationStepData } from "fontoxml-operations/src/types.js";
import Blueprint from "fontoxml-blueprints/src/Blueprint.js";
import { Format } from "fontoxml-schema-experience/src/format.js";
import BlueprintSelection from "fontoxml-blueprints/src/BlueprintSelection.js";
import xq from "fontoxml-selectors/src/xq.js";
import evaluateXPathToString from "fontoxml-selectors/src/evaluateXPathToString.js";
import domInfo from "fontoxml-dom-utils/src/domInfo";
import { NodeId } from "fontoxml-dom-identification/src/types";
import parseStyleAttribute from "./parseStyleAttribute";
import serializeStyleAttribute from "./serializeStyleAttribute";

export default function setCellBackgroundColorCustomMutation(
	argument: OperationStepData & {
		color: string | null;
		cellNodeIds: NodeId[];
	},
	blueprint: Blueprint,
	_format: Format,
	_selection: BlueprintSelection
): CustomMutationResult {
	if (
		!Array.isArray(argument.cellNodeIds) ||
		argument.cellNodeIds.length === 0 ||
		argument.color === undefined
	) {
		return CustomMutationResult.notAllowed();
	}

	let hasChange = false;

	for (const cellNodeId of argument.cellNodeIds) {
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

		const newStyles = { ...cellStyles, "background-color": argument.color };

		// Serialize the new styles for comparison
		const newStyleStr = serializeStyleAttribute(newStyles);

		if (currentStyleStr === newStyleStr) {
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
