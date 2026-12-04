import trackTransforms from './trktransforms.js';

let instance = null;

export default class Canvas {
    constructor(domelem) {
        if (instance) {
            return instance;
        }
        if (domelem) {
            this.canvas =domelem;
            this.ctx = this.canvas.getContext('2d');
            trackTransforms(this.ctx);
            // this.ctx.translate(this.canvas.width * .5, this.canvas.height * .5);
        } else {
            throw "No canvas DOM element has detected!"
        }
        instance = this;
    }

    /**
     * @name DrawPoly
     * @param {Object} ctx 2D graphics context
     * @param {Array} poly [[x,y],...]
     * @param {Object} config display constraints
     */
    static DrawPoly(ctx, poly = [], config = { linewidth: 1, strokeStyle: "#00F", fillStyle: "#0000ff00" }) {
        if (ctx) {
            ctx.save();
            ctx.fillStyle = config.fillStyle;
            ctx.strokeStyle = config.strokeStyle;
            ctx.linewidth = config.linewidth;
            ctx.beginPath();
            let arr = poly;
            let len = arr.length;
            console.log({ arr, len });
            for (let i = 0; i < len; i += 1) {
                if (i == 0) {
                    ctx.moveTo(arr[i][0], arr[i][1]);
                } else {
                    ctx.lineTo(arr[i][0], arr[i][1]);
                }
            }
            ctx.closePath();
            // ctx.fill();
            ctx.stroke();
            ctx.restore();
        }
    }
    DrawPoly(poly = [], config = { linewidth: 1, strokeStyle: "#00F", fillStyle: "#0000ff00" }) {
        if (this.ctx) {
            this.ctx.save();
            this.ctx.fillStyle = config.fillStyle;
            this.ctx.strokeStyle = config.strokeStyle;
            this.ctx.linewidth = config.linewidth;
            this.ctx.beginPath();
            let arr = poly;
            let len = arr.length;
            console.log({ arr, len });
            for (let i = 0; i < len; i += 1) {
                if (i == 0) {
                    this.ctx.moveTo(arr[i][0], arr[i][1]);
                } else {
                    this.ctx.lineTo(arr[i][0], arr[i][1]);
                }
            }
            this.ctx.closePath();
            this.ctx.fill();
            this.ctx.stroke();
            this.ctx.restore();
        }
    }
    /**
     * @name DrawCircle
     * @param {Object} [ ctx ] 
     * @param {Number} x canvas X
     * @param {Number} y canvas Y
     * @param {Number} r radius
     * @param {Object} config 
     */
    static DrawCircle(ctx, x, y, r, config = { linewidth: 1, strokeStyle: "#00F", fillStyle: "#0000ff00" }) {
        if (ctx) {
            ctx.save();
            ctx.linewidth = config.linewidth;
            ctx.strokeStyle = config.strokeStyle;
            ctx.fillStyle = config.fillStyle;
            ctx.moveTo(x, y);
            ctx.beginPath();
            ctx.arc(x, y, r, 0, 2 * Math.PI);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }
    }
    DrawCircle(x, y, r, config = { linewidth: 1, strokeStyle: "#00F", fillStyle: "#0000ff00" }) {
        if (this.ctx) {
            this.ctx.save();
            this.ctx.linewidth = config.linewidth;
            this.ctx.strokeStyle = config.strokeStyle;
            this.ctx.fillStyle = config.fillStyle;
            this.ctx.moveTo(x, y);
            this.ctx.beginPath();
            this.ctx.arc(x, y, r, 0, 2 * Math.PI);
            this.ctx.fill();
            this.ctx.stroke();
            this.ctx.restore();
        }
    }
    /**
     * @name DrawCross
     * @param {Object} ctx 2D graphics context
     * @param {Number} cx center X
     * @param {Number} cy center Y
     * @param {Number} l length of the arm
     * @param {Number} a angle in radian 
     * @param {Object} config drawing attributes
     */
    static DrawCross(ctx, cx, cy, l, a, config = { linewidth: 1, strokeStyle: "#00F", fillStyle: "#0000ff00" }) {
        if (ctx) {
            ctx.save();
            ctx.linewidth = config.linewidth;
            ctx.strokeStyle = config.strokeStyle;
            ctx.fillStyle = config.fillStyle;
            ctx.translate(cx, cy);
            // draw arms
            ctx.beginPath();
            ctx.moveTo(0, -l);
            ctx.lineTo(0, l);
            ctx.stroke();
            ctx.moveTo(-l, 0);
            ctx.lineTo(l, 0);
            ctx.stroke();
            ctx.rotate(a);
            ctx.translate(-cx, -cy);
            ctx.restore();
        }
    }
    DrawCross(cx, cy, l, a, config = { linewidth: 1, strokeStyle: "#00F", fillStyle: "#0000ff00" }) {
        if (this.ctx) {
            this.ctx.save();
            this.ctx.linewidth = config.linewidth;
            this.ctx.strokeStyle = config.strokeStyle;
            this.ctx.fillStyle = config.fillStyle;
            this.ctx.translate(cx, cy);
            // draw arms
            this.ctx.rotate(a);
            this.ctx.beginPath();
            this.ctx.moveTo(0, -l);
            this.ctx.lineTo(0, l);
            this.ctx.stroke();
            this.ctx.moveTo(-l, 0);
            this.ctx.lineTo(l, 0);
            this.ctx.stroke();
            this.ctx.rotate(-a);
            this.ctx.translate(-cx, -cy);
            this.ctx.restore();
        }
    }
}
