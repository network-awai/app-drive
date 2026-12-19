import "@osdk/react-components/styles.css";
import "@awai/ui/style.css";
import "../vendor/awai-ui/kotoba-client-consent.css";
import "./ui/app.css";
import "./ui/drive.css";
import { HOZON_REASONS } from "./App";
import { DriveScreen } from "./DriveScreen";
import { startApp } from "./osdk/startApp";

void startApp("network.awai.hozon", DriveScreen, HOZON_REASONS);
