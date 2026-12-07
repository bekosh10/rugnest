const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('rugdesk', {
  getCfg: () => ipcRenderer.invoke('cfg:get'),
  setCfg: patch => ipcRenderer.invoke('cfg:set', patch),
  pickFolder: opts => ipcRenderer.invoke('pick-folder', opts),
  listPdfs: dir => ipcRenderer.invoke('list-pdfs', dir),
  readFile: p => ipcRenderer.invoke('read-file', p),
  saveFile: (job, name, data, kind) => ipcRenderer.invoke('save-file', { job, name, data, kind }),
  saveAs: (name, data) => ipcRenderer.invoke('save-as', { name, data }),
  reveal: p => ipcRenderer.invoke('reveal', p),
  checkUpdate: () => ipcRenderer.invoke('update:check'),
  applyUpdate: () => ipcRenderer.invoke('update:apply'),
  readJob: p => ipcRenderer.invoke('read-job', p),
  saveTo: (file, data) => ipcRenderer.invoke('save-to', { file, data }),
  onWantClose: cb => ipcRenderer.on('want-close', () => cb()),
  closeOk: () => ipcRenderer.invoke('close-ok'),
  closeCancel: () => ipcRenderer.invoke('close-cancel'),
  onOpenJob: cb => ipcRenderer.on('open-job', (e, p) => cb(p)),
});
