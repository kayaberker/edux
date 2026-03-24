/**
 * Serializes BigInt values to strings for JSON responses.
 * Usage: NextResponse.json(serialize(data))
 */
export function serialize<T>(data: T): T {
  return JSON.parse(JSON.stringify(data, (_, v) =>
    typeof v === 'bigint' ? v.toString() : v
  ))
}

export function bigIntId(id: string | number): bigint {
  return BigInt(id)
}
