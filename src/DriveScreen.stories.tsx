import { DriveScreen, DriveStateView, type ScreenState } from "./DriveScreen";

const meta = {
  title: "Hozon/DriveScreen",
  component: DriveScreen,
  parameters: { layout: "fullscreen" },
};

export default meta;

const states: ScreenState[] = ["loading", "empty", "denied", "error", "stale", "unknown"];

export const LightAndDark = {
  render: () => (
    <div>
      {(["light", "dark"] as const).flatMap((theme) =>
        states.map((state) => (
          <div key={`${theme}-${state}`} data-awai-theme={theme} data-state={state}>
            <DriveStateView state={state} />
          </div>
        )),
      )}
    </div>
  ),
};
