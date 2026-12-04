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

// IDs and eligible placements from the published T07 campaign.
export const T07_APPROVED_ADS=Object.freeze([{
 campaign_id:'120255933005610608',
 adset_id:'120255933029720608',
 ad_id:'120255933037000608',
 pairs:[
  {platform:'fb',placement:'feed',aliases:['facebook_feed','facebook_mobile_feed','facebook_mobile_newsfeed']},
  {platform:'fb',placement:'marketplace',aliases:['facebook_marketplace','facebook_mobile_marketplace']},
  {platform:'fb',placement:'story',aliases:['stories','facebook_story','facebook_stories','facebook_mobile_stories']},
  {platform:'fb',placement:'search',aliases:['facebook_search','facebook_search_results','facebook_mobile_search','facebook_mobile_search_results']},
  {platform:'fb',placement:'reels',aliases:['facebook_reels','facebook_mobile_reels']},
  {platform:'ig',placement:'feed',aliases:['stream','instagram_feed','instagram_stream']},
  {platform:'ig',placement:'story',aliases:['stories','instagram_story','instagram_stories']},
  {platform:'ig',placement:'reels',aliases:['instagram_reels']}
 ]
}]);
