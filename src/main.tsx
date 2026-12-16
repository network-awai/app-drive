import "./ui/app.css";
import "./ui/drive.css";
import { App, HOZON_REASONS } from "./App";
import { startApp } from "./osdk/startApp";

void startApp("network.awai.hozon", App, HOZON_REASONS);
