/**
 * @function trackTransforms
 * @param {*} ctx 
 */
export default function trackTransforms(ctx) {
    let svg = document.createElementNS("http://www.w3.org/2000/svg",'svg')
    let xform = svg.createSVGMatrix()
    ctx.getTransform = function(){ return xform }
    let savedTransforms = []
    let save = ctx.save
    ctx.save = function(){
        savedTransforms.push(xform.translate(0,0))
        return save.call(ctx)
    }
    let restore = ctx.restore
        ctx.restore = function(){
        xform = savedTransforms.pop()
        return restore.call(ctx)
    }
    let scale = ctx.scale
    ctx.scale = function(sx,sy){
        // xform = xform.scaleNonUniform(sx,sy)
        xform = xform.scale(sx,sy)
        return scale.call(ctx,sx,sy)
    }
    let rotate = ctx.rotate
    ctx.rotate = function(radians){
        xform = xform.rotate(radians*180/Math.PI)
        return rotate.call(ctx,radians)
    }
    let translate = ctx.translate
    ctx.translate = function(dx,dy){
        xform = xform.translate(dx,dy)
        return translate.call(ctx,dx,dy)
    }
    let transform = ctx.transform
    ctx.transform = function(a,b,c,d,e,f){
        let m2 = svg.createSVGMatrix()
        m2.a=a
        m2.b=b
        m2.c=c
        m2.d=d
        m2.e=e
        m2.f=f
        xform = xform.multiply(m2)
        return transform.call(ctx,a,b,c,d,e,f)
    }
    let setTransform = ctx.setTransform
    ctx.setTransform = function(...args) {
        if (args.length === 1) {
            xform.a = args[0].a
            xform.b = args[0].b
            xform.c = args[0].c
            xform.d = args[0].d
            xform.e = args[0].e
            xform.f = args[0].f
            return setTransform.call(ctx, xform.a, xform.b, xform.c, xform.d, xform.e, xform.f)
        } else if (args.length === 6) {
            xform.a = parseFloat(args[0])
            xform.b = parseFloat(args[1])
            xform.c = parseFloat(args[2])
            xform.d = parseFloat(args[3])
            xform.e = parseFloat(args[4])
            xform.f = parseFloat(args[5])
            return setTransform.call(ctx, xform.a, xform.b, xform.c, xform.d, xform.e, xform.f)
        }
    }
    let pt  = svg.createSVGPoint()
    ctx.transformedPoint = function(x,y){
        pt.x=x
        pt.y=y
        return pt.matrixTransform(xform.inverse())
    }
    ctx.canvasPoint = function(x,y){
        pt.x=x
        pt.y=y
        return pt.matrixTransform(xform.inverse())
    }
}
