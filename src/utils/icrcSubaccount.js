import { Principal } from '@dfinity/principal'

/**
 * 将钱包 Principal 编码为 32 字节 ICRC-1 子账户。
 * 与 LVLingqu/libs/account.go 的 ToSubaccount 一致（TokenHandler 规则）：
 * 前部补 0，长度标记放在 31 - size，Principal 原始字节靠右存放。
 */
export function toSubaccount(principalInput) {
  const principal =
    principalInput instanceof Principal ? principalInput : Principal.fromText(String(principalInput || ''))
  const bytes = principal.toUint8Array()
  const size = bytes.length

  if (size > 29) {
    throw new Error('principal size exceeds 29 bytes')
  }

  const result = new Uint8Array(32)
  for (let i = 0; i < 32; i++) {
    if (i + size < 31) {
      result[i] = 0
    } else if (i + size === 31) {
      result[i] = size
    } else {
      result[i] = bytes[i + size - 32]
    }
  }
  return result
}
