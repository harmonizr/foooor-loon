// foooor.com 全部笔记解锁（Loon 响应脚本）
// 原理：VIP 门控完全在客户端 theme.js 里判定
//   f0(path) = memberLevel==2 || (memberLevel==1 && endTime>now)
// 本站每页加载时用 Bearer token 请求 /apis/foooor/authInfo，
// 把返回的 user 信息 AES 加密存入 localStorage(__fu)，
// VIP 页据此决定显示 [data-vip-content] 完整内容还是"内容未完"。
// 这里把响应里的 memberLevel 改成 2（永久会员），即可查看全部笔记。

(function () {
  var body = $response.body;
  if ($response.status !== 200 || !body) { $done({}); return; }
  var newBody = null;
  try {
    var json = JSON.parse(body);
    if (json && json.code === 200 && json.data && typeof json.data === 'object') {
      json.data.memberLevel = 2;            // 2 = 永久会员
      json.data.endTime = 4102444800000;   // 2100-01-01 00:00:00 UTC
      newBody = JSON.stringify(json);
    }
  } catch (e) {}
  if (newBody) {
    $done({ body: newBody });
  } else {
    $done({});
  }
})();
