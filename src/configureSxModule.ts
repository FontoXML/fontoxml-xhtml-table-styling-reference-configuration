import { SxModule } from "fontoxml-modular-schema-experience/src/sxManager";
import registerCustomXPathFunction from "fontoxml-selectors/src/registerCustomXPathFunction";
import configureAsXhtmlTableElements from "fontoxml-table-flow-xhtml/src/configureAsXhtmlTableElements.js";
import parseStyleAttribute from "./api/parseStyleAttribute";
import namespaceManager from "fontoxml-dom-namespaces/src/namespaceManager";
import { XQDynamicContext } from "fontoxml-selectors/src/types";

// This namespace can be added in `config/configuration.ts`
const appNamespace = namespaceManager.getNamespaceUri(null, 'app');

export default function configureSxModule(sxModule: SxModule) {
	// configure xhtml table
	configureAsXhtmlTableElements(sxModule, {
		table: { tableFilterSelector: 'self::table' },
		cellStylingTranslationQuery: 'import module namespace app = "http://www.fontoxml.com/app"; app:cellStylingTranslationQuery(., $tableEdges)'
	});

	registerCustomXPathFunction(
		{
			namespaceURI: appNamespace,
			localName: "parseStyleAttribute",
		},
		['xs:string'],
		'map(*)?',
		function (_dynamicContext: XQDynamicContext, styleString: string) {
			return parseStyleAttribute(styleString);
		}
	);
}
