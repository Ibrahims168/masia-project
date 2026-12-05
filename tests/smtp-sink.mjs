// Local SMTP sink for tests: accepts any login and stores each message as tests/.mail/<n>.eml. Nothing is delivered.
// Create the file tests/.mail/FAIL to make it answer every message with a temporary failure (451).
import net from "node:net";
import fs from "node:fs";
const DIR = new URL("./.mail/", import.meta.url);
fs.mkdirSync(DIR, { recursive: true });
let n = fs.readdirSync(DIR).filter((f) => f.endsWith(".eml")).length;
net.createServer((s) => {
  let data = false, buf = "", msg = "", env = {};
  const w = (l) => s.write(l + "\r\n");
  w("220 sink ESMTP");
  s.on("data", (chunk) => {
    buf += chunk.toString("utf8");
    let i;
    while ((i = buf.indexOf("\r\n")) >= 0) {
      const line = buf.slice(0, i); buf = buf.slice(i + 2);
      if (data) {
        if (line === ".") {
          data = false;
          if (fs.existsSync(new URL("FAIL", DIR))) { w("451 4.3.0 temporary failure (test)"); continue; }
          fs.writeFileSync(new URL(`${++n}.eml`, DIR), `X-Env-From: ${env.from}\r\nX-Env-To: ${env.to}\r\n${msg}`);
          w("250 OK queued as " + n); msg = "";
        } else msg += (line.startsWith("..") ? line.slice(1) : line) + "\r\n";
        continue;
      }
      const u = line.toUpperCase();
      if (u.startsWith("EHLO")) { s.write("250-sink\r\n250-AUTH PLAIN LOGIN\r\n250 8BITMIME\r\n"); }
      else if (u.startsWith("HELO")) w("250 sink");
      else if (u.startsWith("AUTH PLAIN")) w("235 ok");
      else if (u.startsWith("AUTH LOGIN")) { w("334 VXNlcm5hbWU6"); s.once("data", () => { w("334 UGFzc3dvcmQ6"); s.once("data", () => w("235 ok")); }); buf = ""; }
      else if (u.startsWith("MAIL FROM")) { env = { from: line.slice(10), to: [] }; w("250 ok"); }
      else if (u.startsWith("RCPT TO")) { env.to.push(line.slice(8)); w("250 ok"); }
      else if (u === "DATA") { data = true; w("354 go"); }
      else if (u === "QUIT") { w("221 bye"); s.end(); }
      else w("250 ok");
    }
  });
  s.on("error", () => {});
}).listen(2525, "127.0.0.1", () => console.log("smtp sink on 2525"));
