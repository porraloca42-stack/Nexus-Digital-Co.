// One registry for the landing, router and aggregate counters. Only approved campaign/creative codes.
// Never put user-provided labels, identifiers or URLs here.
export const CREATIVE_REGISTRY=Object.freeze({
 oft_t03:Object.freeze(['imagem_01','video_01']),
 // T05 image still uses the approved T03 URL; keep historical labels valid.
 oft_t05:Object.freeze(['imagem_01','video_01']),
 oft_t06:Object.freeze(['video_01']),
 oft_t07:Object.freeze(['imagem_01'])
});
export function knownCreative(campaign,creative){
 return typeof campaign==='string'&&typeof creative==='string'&&Object.hasOwn(CREATIVE_REGISTRY,campaign)&&CREATIVE_REGISTRY[campaign].includes(creative);
}

// Populate only after actual T07 ad IDs and placement macros are verified.
export const T07_APPROVED_ADS=Object.freeze([]);
