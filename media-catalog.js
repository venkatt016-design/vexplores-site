// Editorial source of truth. Null links are intentionally absent from visitor UI.
// 20 Nov 2026: Parvati (weSGzzlFE78) and Shiva (XUPV9v1hxS4) finals confirmed by Venkat in chat.
// Do not mark a review render as approved merely because its filename says Final.
export const catalog = [
  {id:'great-friendship-title',title:'The Great Friendship · title sequence',approval:'approved-title-preview',kind:'local',src:'assets/title-sequence.mp4',poster:'assets/title-poster.jpg',note:'Title sequence only. The short film remains in production. Original media, unchanged.'},
  // format:'video' = 16:9 card under "YouTube videos"; format:'reel' = 9:16 card under "Reels".
  // 22 Dec 2026: Parvati now points to the crown-edit re-upload (fQ5Abvk--gs), replacing weSGzzlFE78.
  {id:'parvati-final',format:'video',title:'Parvati Panchakam',meta:'Animated lyrical film · 4:28',approval:'approved-public',kind:'youtube',url:'https://www.youtube.com/watch?v=fQ5Abvk--gs',poster:'https://i.ytimg.com/vi/fQ5Abvk--gs/maxresdefault.jpg',note:'Animated lyrical film · KALYANASUNDARA series · 4:28. Opens without autoplay.'},
  {id:'shiva-final',format:'video',title:'Shiva Panchakshari Stotram',meta:'Animated lyrical film · 4:00',approval:'approved-public',kind:'youtube',url:'https://www.youtube.com/watch?v=XUPV9v1hxS4',poster:'https://i.ytimg.com/vi/XUPV9v1hxS4/maxresdefault.jpg',note:'Animated lyrical film · 4:00, 4K. Opens without autoplay.'},
  {id:'parvati-reel',format:'reel',title:'Parvati Panchakam',meta:'Full-screen reel · 4:28',approval:'approved-public',kind:'youtube',url:'https://www.youtube.com/watch?v=n6RvGf8yvkY',poster:'https://i.ytimg.com/vi/n6RvGf8yvkY/maxresdefault.jpg',note:'Vertical reel · 4:28. Opens without autoplay.'},
  {id:'shiva-reel',format:'reel',title:'Shiva Panchakshari Stotram',meta:'Full-screen reel · 4:00',approval:'approved-public',kind:'youtube',url:'https://www.youtube.com/watch?v=V_cRa76ivFA',poster:'https://i.ytimg.com/vi/V_cRa76ivFA/maxresdefault.jpg',note:'Vertical reel · 4:00. Opens without autoplay.'}
];
