export function getVisualCenter(rings, precision = 1.0) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const [x, y] of rings[0]) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
    }

    const width = maxX - minX;
    const height = maxY - minY;
    const cellSize = Math.max(width, height);
    if (cellSize === 0) return [minX, minY];

    // Signed distance from point to polygon outline (positive = inside, negative = outside)
    function pointToPolygonDist(x, y) {
        let inside = false;
        let minDistSq = Infinity;
    
        for (const ring of rings) {
            for (let i = 0, len = ring.length, j = len - 1; i < len; j = i++) {
                const [ax, ay] = ring[i];
                const [bx, by] = ring[j];
        
                if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) {
                    inside = !inside;
                }
        
                // Squared distance from (x, y) to segment AB
                let dx = bx - ax, dy = by - ay;
                if (dx !== 0 || dy !== 0) {
                    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
                    dx = x - (ax + t * dx);
                    dy = y - (ay + t * dy);
                } else {
                    dx = x - ax;
                    dy = y - ay;
                }
                minDistSq = Math.min(minDistSq, dx * dx + dy * dy);
            }
        }
      return (inside ? 1 : -1) * Math.sqrt(minDistSq);
    }

    function createCell(x, y, h) {
        const d = pointToPolygonDist(x, y);
        return { x, y, h, d, max: d + h * Math.SQRT2 };
    }

    // Start with the bounding box center and the area-weighted centroid as initial candidates
    let bestCell = createCell(minX + width / 2, minY + height / 2, 0);
    const centroid = getAreaCentroid(rings[0]);
    const centroidCell = createCell(centroid[0], centroid[1], 0);
    if (centroidCell.d > bestCell.d) bestCell = centroidCell;

    // Seed grid covering the bounding box
    const queue = [];
    let h = cellSize / 2;
    for (let x = minX; x < maxX; x += cellSize) {
        for (let y = minY; y < maxY; y += cellSize) {
            queue.push(createCell(x + h, y + h, h));
        }
    }

    // Branch-and-bound quadtree search prioritizing cells with the highest max potential distance
    while (queue.length > 0) {
        queue.sort((a, b) => b.max - a.max);
        const cell = queue.shift();
    
        if (cell.d > bestCell.d) bestCell = cell;
        if (cell.max - bestCell.d <= precision) continue;
    
        h = cell.h / 2;
        queue.push(
            createCell(cell.x - h, cell.y - h, h),
            createCell(cell.x + h, cell.y - h, h),
            createCell(cell.x - h, cell.y + h, h),
            createCell(cell.x + h, cell.y + h, h)
        );
    }
    return [bestCell.x, bestCell.y];
}

export function getAreaCentroid(ring) {
    let area = 0, x = 0, y = 0;
    for (let i = 0, len = ring.length, j = len - 1; i < len; j = i++) {
        const [x1, y1] = ring[j], [x2, y2] = ring[i];
        const f = x1 * y2 - x2 * y1;
        area += f;
        x += (x1 + x2) * f;
        y += (y1 + y2) * f;
    }
    return area === 0 ? ring[0] : [x / (3 * area), y / (3 * area)];
}

if (true) {

    const cShape = [
        [
            [10, 0], [10, 0], [10, 2], [-2, 2],
            [2, 8], [10, 8], [17, 10], [0, 10]
        ]
    ];

    console.log(getVisualCenter(cShape, .5))
}
