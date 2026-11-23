# Security — playlist cap

## Closed in tests

| Issue | Behavior |
| --- | --- |
| Over the cap | refused |
| Equal to the cap | allowed |
| Repeated id | refused |
| Network | not called |

## Attack angles

1. Treating a track id as an AtomicAssets asset id.  
2. Claiming audio was played or licensed.  
3. Sending the unbox example request from a unit test.

## Honesty limits

Pure duration sum. Not a player.
