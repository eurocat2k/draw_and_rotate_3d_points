const border_width = 60;
let conf;
/**
 * @name Normalize
 * @description calculates initial scale factor and gets limits
 * @param {Array} poly array of coordinates (Stereographic: X.Y in meters)
 * @param {Object} config attribues - partly initialized
 */
export const Normalize = (poly = [], config = {}) => { 
    let plen = poly.length;
    for (let i = 0; i < plen; i += 1) {
        let curr = poly[i];
        let next = poly[(i + 1) % plen];
        // Mins
        if (curr.x < config.minx) {
            config.minx = curr.x;
        }
        if (-curr.y < config.miny) {
            config.miny = -curr.y;
        }
        // Maxes
        if (curr.x > config.maxx) {
            config.maxx = curr.x;
        }
        if (-curr.y > config.maxy) {
            config.maxy = -curr.y;
        }
        // 
    }
    config['scale'] = Math.max(config.width - border_width, config.height - border_width) / Math.abs(Math.max(config.maxx, config.minx) - Math.min(config.maxx, config.minx));
    config['cx'] = 0;
    config['cy'] = 0;
};

/**
 * @name getRandomNumberInRange
 * @param {Number} min 
 * @param {Number} max 
 * @returns {Number} random result in range
 */
export function getRandomNumberInRange(min, max, round = true) {
    return round ? Math.floor(Math.random() * (max - min)) + min : Math.random() * (max - min) + min;
}

/**
 * @name Rad2Deg
 * @param {Number} rad radian
 * @returns {Number} degrees
 */
export function Rad2Deg(rad = 0) {
    return (rad * 180.0) / Math.PI;
}

/**
 * @name Deg2Rad
 * @param {*} deg 
 * @returns 
 */
export function Deg2Rad(deg = 0) {
    return (rad * Math.PI) / 180.0;
}

/**
 * @name ProjectPerspective
 * @param {Array} point 3D coordinates
 * @returns {Array} of projected 2D coordinates
 */
export function ProjectPerspective(point, config) {
    let x = point[0],
        y = point[1],
        z = point[2];
    return [
        x / (z + config.f),
        y / (z +config.f)
    ];
}

/**
 * @name project
 * @param {Array} point 3D coord
 */
export function project(point, config) {
    let perspective = ProjectPerspective(point, config);
    let x = perspective[0],
        y = perspective[1];
    return [
        config.width * (x - config.model_min_x) / (config.model_max_x - config.model_min_x),
        config.height * (-y - config.model_min_y) / (config.model_max_y - config.model_min_y)
    ]
}

/**
 * InitGeometry
 */
export function InitGeometry(points, config) {
    for (let x = -1; x <= 1; x += config.step) {
        for (let y = -1; y <= 1; y += config.step) {
            for (let z = -1; z <= 1; z += config.step) {
                points.push([x, y, z]);
            }
        }
    }
}
/**
 * @name renderPoint
 * @param {Array} point 2D point
 */
export function renderPoint(point, gc, config) {
    let projected = project(point, config);
    let x = projected[0],
        y = projected[1];
    gc.DrawCircle(x, y, 2, { fillStyle: "#ff00ea" });
}

export default {
    Normalize
    , getRandomNumberInRange
    , Rad2Deg
    , Deg2Rad
    , InitGeometry
    , renderPoint
    , project
    , ProjectPerspective
};
