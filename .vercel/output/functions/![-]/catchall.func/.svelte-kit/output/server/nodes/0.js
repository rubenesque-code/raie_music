import * as universal from '../entries/pages/_layout.ts.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+layout.ts";
export const imports = ["_app/immutable/nodes/0.kQ2HrDTy.js","_app/immutable/chunks/Ct8y_Tni.js","_app/immutable/chunks/Bko8kUXV.js","_app/immutable/chunks/CT_H1bDv.js","_app/immutable/chunks/CJthk36l.js","_app/immutable/chunks/DgFPrtRZ.js","_app/immutable/chunks/CBmluB0F.js","_app/immutable/chunks/BjmFEo2q.js","_app/immutable/chunks/BwcsPs6M.js","_app/immutable/chunks/CQeXG3OA.js","_app/immutable/chunks/DnrsLUTE.js","_app/immutable/chunks/Bj7GMYu8.js","_app/immutable/chunks/B9wM6LRG.js","_app/immutable/chunks/u4km4ICX.js"];
export const stylesheets = ["_app/immutable/assets/bar.Dqj7qlns.css","_app/immutable/assets/0.BhWrLqNV.css"];
export const fonts = [];
