import { contextBridge } from "electron";

contextBridge.exposeInMainWorld("api", {
    version: "Matrix Desktop v1"
});