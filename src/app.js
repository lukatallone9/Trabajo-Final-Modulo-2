import { TaskManager } from "./js/TaskManager.js";
import { TaskUi } from "./js/TaskUi.js";
import { Gallery } from "./js/Gallery.js";

const manager = new TaskManager();
const taskUi = new TaskUi(manager);
const gallery = new Gallery();

taskUi.render();
