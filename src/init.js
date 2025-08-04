import { Application } from "pixi.js";

import loop from "./loop";

import "./style.css";


const app = new Application();
await app.init({ background: '#1099bb', resizeTo: window });
app.ticker.add((ticker) => loop(ticker.deltaTime));
document.body.appendChild(app.canvas);
