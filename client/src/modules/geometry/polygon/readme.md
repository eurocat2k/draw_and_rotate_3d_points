# align center of two embedded shapes

```
    Big or parent rect
    +--------------------------------------------+ < BMAXY-------+
    |                                            |               |
    |   Inner rect                               |               |
    |   +-------------+                          | < imaxy-+     |
    |   |             |   X                      | < BCY   |     | BDY
    |   |      x      |                          | < icy   | idy |
    |   |             |                          |         |     |
    |   +-------------+                          | < iminy-+     |
    +--------------------------------------------+ < BMINY-------+
    ^   ^      ^      ^   ^                      ^
  BMINX |     icx     |  BCX                   BMAXX 
    |   |      |      |   |                      |
    |   |      +----------+                      |
    |   |          dcx|                          |
    |   |             |                          |
    | iminx         imaxx                        |
    |   +-------------+                          |
    |         idx                                |
    +--------------------------------------------+
                         BDX
```
1. align inner rect's centerX to the parent centerX by
