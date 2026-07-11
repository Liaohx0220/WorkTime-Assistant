export class AppStore{constructor(){this.state={settings:null,records:[],route:'dashboard'};this.listeners=new Set()}subscribe(fn){this.listeners.add(fn);return()=>this.listeners.delete(fn)}set(patch){Object.assign(this.state,patch);this.listeners.forEach(fn=>fn(this.state))}}
export const store=new AppStore();
