const { app, BrowserWindow, Menu } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(__dirname, "icon.ico"),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile("school.html");
  // remove top menu-bar for kiosk feel
  Menu.setApplicationMenu(null);
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());