/**
 * @name InitGeometry
 * @param {Array} poly array of 2D coordinates
 * @param {*} z the layer offset from the XY plane
 */
export function InitGeometry(poly = [], z = 0) {
    let points3d = [];
    points3d = poly.map(e => [e[0], e[1], z]);
    return points3d;
}
/**
 * @name RenderPoint
 * @param {Array} point of 3D coords: X,Y,Z
 */
export function PerspectiveProject(point = [0, 0, 0]) {
    let x = point[0],
        y = point[1],
        z = point[2];
        // z = 0;
    console.log({ point });
    return [
        // x / (z + 1) == 0 ? 1 : (z + 1),
        // y / (z + 1) == 0 ? 1 : (z + 1)
        x / (z + 4),
        y / (z + 4)
    ];
}

/**
 * @name RotatePoint3DY
 * @param {Array} point 3D coordinate
 * @param {Number} theta angle in radians
 */
export function RotatePoint3DY(point, theta) {
    let x = point[0],
        y = point[1],
        z = point[2];
    return [
        Math.cos(theta) * x - Math.sin(theta) * z,
        y,
        Math.sin(theta) * x + Math.cos(theta) * z
    ];
}

/**
 * @name RotatePoint3DX
 * @param {Array} point 3D coordinate
 * @param {Number} theta angle in radians
 */
export function RotatePoint3DX(point, theta) {
    let x = point[0],
        y = point[1],
        z = point[2];
    return [
        x,
        Math.cos(theta) * y - Math.sin(theta) * z,
        Math.sin(theta) * y + Math.cos(theta) * z
    ];
}

/**
 * @name RotatePoint3DZ
 * @param {Array} point 3D coordinate
 * @param {Number} theta angle in radians
 */
export function RotatePoint3DZ(point, theta) {
    let x = point[0],
        y = point[1],
        z = point[2];
    return [
        Math.cos(theta) * x - Math.sin(theta) * y,
        Math.sin(theta) * x + Math.cos(theta) * y,
        z
    ];
}

/**
 * @name ProjectPoint3DTo2D
 * @param {Array} point coordinates
 * @param {Object} config configuration params
 * @returns {Array} projected coordinates
 */
export function ProjectPoint3DTo2D(point, config = {}) {
    // console.log({ point });
    let perspective = PerspectiveProject(point);
    let x = perspective[0],
        y = perspective[1];
    
    return [
        config.width * (x - config.minx) / (config.maxx - config.minx),
        config.height * (1 - y - config.miny) / (config.maxy - config.miny)
    ]
}
/**
 * @name default batch exports
 */
export default {
    ProjectPoint3DTo2D
    , RotatePoint3DZ
    , RotatePoint3DX
    , RotatePoint3DY
    , PerspectiveProject
    , InitGeometry
}
