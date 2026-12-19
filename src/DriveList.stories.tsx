import { Card, Heading } from "@awai/ui/react";
import type { ScreenState } from "./DriveScreen";

const meta = {
  title: "Hozon/DriveList",
  component: Card,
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
            <Card>
              <Heading level={2}>一覧</Heading>
              <p>{state === "empty" ? "ファイルはまだありません。" : state === "loading" ? "読み込んでいます。" : state === "unknown" ? "状態を確認できません。" : state}</p>
            </Card>
          </div>
        )),
      )}
    </div>
  ),
};
