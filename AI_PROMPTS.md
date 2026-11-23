# AI handoff — playlist under a cap

## Non-negotiables

1. Two tracks of 90 under a cap of 200 → ok, total **180**.
2. 90 and 10 under a cap of 100 → ok, total **100**. Equal to the cap is allowed.
3. Two tracks of 90 under a cap of 100 → not ok.
4. The same id twice → not ok.
5. Ids are 1..32 of `a-z`, `0-9`, or hyphen. One to twelve tracks. Each track is 1..600 seconds. The cap is 1..7200 seconds.
6. Nothing is played. A track id is **not** an AtomicAssets asset id. No schema is read. HTTP stays `executed: false`.

## Do not

- Treat an unsent `unboxassets` example as this sum.
- Claim a live player shipped.
