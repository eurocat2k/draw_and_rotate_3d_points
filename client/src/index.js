import Canvas from './modules/canvas/index.js';
import fir, { MapCoords } from './modules/fir/index.js';
import { getVisualCenter } from './modules/geometry/polygon/index.js';
import threed, { RotatePoint3DY, RotatePoint3DX, RotatePoint3DZ } from './modules/geometry/3d/index.js';
import {
    getRandomNumberInRange
    , Deg2Rad
    , Rad2Deg
    , InitGeometry
    , renderPoint
} from './modules/utils/index.js';
/*******************************************************************************
 * Main program
 *****************************************************************************/
window.onload = (() => {
    let gc, domelem = document.querySelector('canvas#canvas');
    if (!domelem) throw "Can't continue, no canvas detected";
    gc = new Canvas(domelem);
    const Yaw = document.querySelector('#yval');
    const Pitch = document.querySelector('#pval');
    const Roll = document.querySelector('#rval');
    const config = {};
    config['step'] = getRandomNumberInRange(.25, 1, false);
    config['width'] = gc.canvas.width;
    config['height'] = gc.canvas.height;
    config['model_min_x'] = -2;
    config['model_max_x'] = 2;
    config['model_min_y'] = -2;
    config['model_max_y'] = 2;
    config['f'] = getRandomNumberInRange(.1, 4.2, false);
    let points = [];
    let ytheta = 0, xtheta = 0, ztheta = 0;
    let dxtheta = getRandomNumberInRange(.0125, .0252);
    let dytheta = getRandomNumberInRange(.0135, .0258);
    let dztheta = getRandomNumberInRange(.0115, .0255);
    let epsilon = 1.0e-8;
    /**
     * @name render function with arguments
     */
    function render(gc, config) {
        gc.ctx.beginPath();
        gc.ctx.fillStyle = "#7dd1f1";
        gc.ctx.clearRect(0, 0, 600, 600);
        gc.ctx.closePath();
        // ytheta += dytheta;
        if ((ytheta) < 2 * Math.PI) {
            ytheta += dytheta;
        } else {
            ytheta = ytheta % dytheta;
        }
        // xtheta += dxtheta;
        if ((xtheta) < 2 * Math.PI) {
            xtheta += dxtheta;
        } else {
            xtheta = xtheta % dxtheta;
        }
        // ztheta += dztheta;
        if ((ztheta) < 2 * Math.PI) {
            ztheta += dztheta;
        } else {
            ztheta = ztheta % dztheta;
        }
        // update labels
        Yaw.textContent = ((360.0 + Rad2Deg(ytheta).toFixed(0)) % 360.0).toString(10).padStart(3, 0);
        Pitch.textContent = ((360.0 + Rad2Deg(xtheta).toFixed(0)) % 360.0).toString(10).padStart(3, 0);
        Roll.textContent = ((360.0 + Rad2Deg(ztheta).toFixed(0)) % 360.0).toString(10).padStart(3, 0);
        // render each rotated and projected points
        points.forEach((point) => {
            point = RotatePoint3DY(point, ytheta);  // yaw
            point = RotatePoint3DX(point, xtheta);  // pitch
            point = RotatePoint3DZ(point, ztheta);  // roll
            renderPoint(point, gc, config);         // render point on 2D canvas
        });
        requestAnimationFrame(() => { render(gc, config) });    // repeat
    }
    // =========================================================================
    InitGeometry(points, config);   // Init 3D points
    // fillup vertices
    document.querySelector('#vval').textContent = (points.length).toString(10).padStart(3, '0');
    document.querySelector('#fval').textContent = (config.f).toFixed(1);
    document.querySelector('#sval').textContent = (config.step).toFixed(3);
    render(gc, config);             // main loop
    // =========================================================================
})();

