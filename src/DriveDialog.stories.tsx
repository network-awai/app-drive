import { ActionButton, Dialog } from "@osdk/react-components/primitives";
import { Field, Stack } from "@awai/ui/react";
import type { ScreenState } from "./DriveScreen";

const meta = {
  title: "Hozon/DriveDialog",
  component: Field,
  parameters: { layout: "padded" },
};

export default meta;

const states: ScreenState[] = ["loading", "empty", "denied", "error", "stale", "unknown"];

export const LightAndDark = {
  render: () => (
    <div>
      {(["light", "dark"] as const).flatMap((theme) =>
        states.map((state) => (
          <div key={`${theme}-${state}`} data-awai-theme={theme} data-state={state}>
            <Dialog isOpen onOpenChange={() => undefined} title={`ファイルを追加（${state}）`} footer={<ActionButton variant="primary">保存</ActionButton>}>
              <Stack>
                <Field id={`drive-dialog-${theme}-${state}`} label="ファイル名">
                  {(attributes) => <input {...attributes} value="しおり" readOnly />}
                </Field>
              </Stack>
            </Dialog>
          </div>
        )),
      )}
    </div>
  ),
};
