import { ButtonWithDrop, Drop, MastheadToolbar, MastheadToolbarButtons, Menu } from "fds/components";

import FxOperationButton from "fontoxml-fx/src/FxOperationButton";
import FxOperationMenuItem from "fontoxml-fx/src/FxOperationMenuItem";
import { BACKGROUND_COLOR_BUTTONS, BORDER_MODES, BORDER_STYLES, BORDER_WIDTHS } from "./api/constants";


/**
 * This component should be used in the Masthead of the application to provide table styling options.
 * Check this for more information:
 * https://documentation.fontoxml.com/latest/masthead-76dec04281f6#step-1
 */
const TableStylingToolbar: React.FC = () => {
	return (
		<MastheadToolbar>
			<MastheadToolbarButtons>
				<ButtonWithDrop
					label={"Background Color"}
					renderDrop={() => (
						<Drop>
							<Menu>
								{BACKGROUND_COLOR_BUTTONS.map(({ label, color }) => (
									<FxOperationMenuItem
										key={label}
										label={label}
										operationName=":set-background-color-for-selected-cells"
										operationData={{ color }}
									/>
								))}
							</Menu>
						</Drop>
					)}
				/>
			</MastheadToolbarButtons>

			<MastheadToolbarButtons>
				{BORDER_MODES.map(({ icon, borderMode }) => (
					<FxOperationButton
						key={borderMode}
						icon={icon}
						label=""
						operationName="set-border-mode-for-selected-cells"
						operationData={{ borderMode }}
					/>
				))}
			</MastheadToolbarButtons>

			<MastheadToolbarButtons>
				<ButtonWithDrop
					label={"Line style"}
					renderDrop={() => {
						return (
							<Drop>
								<Menu>
									{BORDER_STYLES.map(({ label, style }) => (
										<FxOperationMenuItem
											key={label}
											label={label}
											operationName=":set-borders-for-selected-cells"
											operationData={{ borderStyle: style }}
										/>
									))}
								</Menu>
							</Drop>
						);
					}}
				/>
			</MastheadToolbarButtons>

			<MastheadToolbarButtons>
				<ButtonWithDrop
					label={"Line weight"}
					renderDrop={() => {
						return (
							<Drop>
								<Menu>
									{BORDER_WIDTHS.map((value) => (
										<FxOperationMenuItem
											key={value}
											label={value}
											operationName=":set-borders-for-selected-cells"
											operationData={{ borderWidth: value }}
										/>
									))}
								</Menu>
							</Drop>
						);
					}}
				/>
			</MastheadToolbarButtons>
		</MastheadToolbar>
	);
};

export default TableStylingToolbar;
