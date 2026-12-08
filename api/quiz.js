const ECONOMY_API =
  'https://api.odcloud.kr/api/15131287/v1/uddi:28b321b1-0351-4451-956c-8e197151877f';

module.exports = async (req, res) => {
  const url = `${ECONOMY_API}?page=1&perPage=1000&serviceKey=${process.env.QUIZ_API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    res.status(response.status).json(data);
  } catch (error) {
    res.status(502).json({ message: '퀴즈 API 호출에 실패했습니다.' });
  }
};