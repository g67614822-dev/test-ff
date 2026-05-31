export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');
  
  const { uid, region = 'mena' } = req.query;
  
  if(!uid || uid.length < 9) {
    return res.status(200).json({error:1, username:null});
  }
  
  try {
    const api = `https://shop2game.com/api/pub/verifyFreeFire?userId=${uid}&region=${region}`;
    const response = await fetch(api, {
      headers: {'User-Agent': 'Mozilla/5.0 Chrome/120'}
    });
    const data = await response.json();
    return res.status(200).json(data);
  } catch(e) {
    return res.status(200).json({error:1, username:null});
  }
}
