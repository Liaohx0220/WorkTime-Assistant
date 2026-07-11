// 统一同步适配层：离线版不发起网络请求，未来可注入 Supabase/Firebase/REST 实现。
export const syncService={provider(){return localStorage.getItem('gongshi-sync-provider')||'none'},async status(){return{provider:this.provider(),online:false,message:'当前为离线模式，数据仅保存在本机。'}}};
