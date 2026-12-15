const PASSWORD_CODE_KEYS = {
  1e3: "pwd_15",
  1001: "pwd_16",
  1002: "pwd_17",
  1003: "pwd_18"
};
const PASSWORD_CODE_TEXT = {
  1e3: "匿名调用，请先登录",
  1001: "未设置交易密码",
  1002: "交易密码错误",
  1003: "已锁定（10分钟内满5次），请一小时后重试"
};
function toNumber(value) {
  if (typeof value === "bigint") return Number(value);
  if (typeof value === "number") return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : NaN;
  }
  return NaN;
}
function translateCode(code, t) {
  const key = PASSWORD_CODE_KEYS[code];
  if (typeof t === "function" && key) {
    const text = t(key);
    if (text && text !== key) return text;
  }
  return PASSWORD_CODE_TEXT[code] || "";
}
function readField(text, name) {
  const matched = String(text).match(new RegExp(`(?:^|[,;\\s])${name}\\s*[:=]\\s*([^,;]+)`, "i"));
  return matched ? matched[1].trim() : "";
}
function readPasswordError(err) {
  if (err && typeof err === "object") {
    return {
      code: toNumber(err.code),
      failCount: toNumber(err.failCount),
      maxFails: toNumber(err.maxFails)
    };
  }
  const text = String(err);
  const code = toNumber(readField(text, "code") || text.trim());
  if (!PASSWORD_CODE_KEYS[code]) return null;
  return {
    code,
    failCount: toNumber(readField(text, "failCount")),
    maxFails: toNumber(readField(text, "maxFails"))
  };
}
function formatKnownError(parsed, t) {
  const text = translateCode(parsed.code, t);
  if (parsed.code === 1002) {
    const failCount = parsed.failCount;
    const maxFails = parsed.maxFails;
    if (Number.isFinite(failCount) && Number.isFinite(maxFails) && maxFails > 0) {
      return `${text}（${failCount}/${maxFails}）`;
    }
  }
  return text;
}
function formatPasswordResultError(err, t) {
  if (err == null || err === "") return "";
  const parsed = readPasswordError(err);
  if (parsed && PASSWORD_CODE_KEYS[parsed.code]) return formatKnownError(parsed, t);
  if (typeof err === "string") {
    const message = readField(err, "message");
    return message || err;
  }
  if (typeof err === "object" && typeof err.message === "string" && err.message) return err.message;
  if (typeof err === "number" || typeof err === "bigint") return String(err);
  return "";
}
export {
  formatPasswordResultError as f
};
