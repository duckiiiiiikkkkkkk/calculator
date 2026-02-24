const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow() {
  const win = new BrowserWindow({
    width: 340,
    height: 500,
    resizable: false,
    title: '计算器',
    webPreferences: {
      nodeIntegration: false
    }
  })

  win.loadFile('calculator.html')
  win.setMenu(null) // 隐藏菜单栏
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  app.quit()
})
