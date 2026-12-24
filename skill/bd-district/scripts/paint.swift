import Foundation
import CoreImage
import Vision
import ImageIO
import UniformTypeIdentifiers
// paint <in> <out.png> <width> <radius> <mode> [x y w h crop fractions]
let a=CommandLine.arguments
let W0=Int(a[3])!, R=Int(a[4])!, mode=a[5]
let ctx=CIContext()
var ci=CIImage(contentsOf:URL(fileURLWithPath:a[1]),options:[.applyOrientationProperty:true])!
if a.count>9 { let e=ci.extent; let c=a[6...9].map{CGFloat(Double($0)!)}
 ci=ci.cropped(to:CGRect(x:e.width*c[0],y:e.height*(1-c[1]-c[3]),width:e.width*c[2],height:e.height*c[3])); ci=ci.transformed(by:.init(translationX:-ci.extent.minX,y:-ci.extent.minY)) }
let s=CGFloat(W0)/ci.extent.width
ci=ci.applyingFilter("CILanczosScaleTransform",parameters:["inputScale":s])
let W=W0,H=Int(ci.extent.height.rounded(.down))
let cs=CGColorSpace(name:CGColorSpace.sRGB)!
var px=[UInt8](repeating:0,count:W*H*4)
ctx.render(ci,toBitmap:&px,rowBytes:W*4,bounds:CGRect(x:0,y:0,width:W,height:H),format:.RGBA8,colorSpace:cs)
var mask=[Float](repeating:1,count:W*H)
func ss(_ e0:Float,_ e1:Float,_ x:Float)->Float{let t=max(0,min(1,(x-e0)/(e1-e0)));return t*t*(3-2*t)}
if mode.hasPrefix("fg") {
 let cg=ctx.createCGImage(ci,from:CGRect(x:0,y:0,width:W,height:H))!
 let h=VNImageRequestHandler(cgImage:cg); let r=VNGenerateForegroundInstanceMaskRequest(); try h.perform([r])
 guard let o=r.results?.first else {print(a[1],"no fg");exit(2)}
 print(a[1],"instances",o.allInstances.count)
 let b=try o.generateScaledMaskForImage(forInstances:o.allInstances,from:h)
 CVPixelBufferLockBaseAddress(b,.readOnly); let p=CVPixelBufferGetBaseAddress(b)!,rb=CVPixelBufferGetBytesPerRow(b)
 for y in 0..<H{let q=p.advanced(by:y*rb).assumingMemoryBound(to:Float.self);for x in 0..<W{mask[y*W+x]=q[x]}}
}
if mode.hasPrefix("dark") { let v=mode.dropFirst(4).split(separator:"-").map{Float($0)!}
 for i in 0..<W*H{let l=0.3*Float(px[i*4])+0.59*Float(px[i*4+1])+0.11*Float(px[i*4+2]);mask[i]=1-ss(v[0],v[1],l)} }
if mode.hasPrefix("warm") { let v=mode.dropFirst(4).split(separator:"-").map{Float($0)!} // dark OR redder than blue
 for i in 0..<W*H{let r=Float(px[i*4]),g=Float(px[i*4+1]),b=Float(px[i*4+2]);let l=0.3*r+0.59*g+0.11*b
  mask[i]=max(1-ss(v[0],v[1],l),ss(25,60,r-min(b,g)*0.5-b*0.5))} }
if mode.hasPrefix("cloud"){for i in 0..<W*H{mask[i]=ss(95,215,Float(px[i*4]))}}
if mode=="alpha"{for i in 0..<W*H{mask[i]=Float(px[i*4+3])/255}}
let src=px; var off:[[(Int,Int)]]=Array(repeating:[],count:8)
if R>0 { for y in -R...R{for x in -R...R where x*x+y*y<=R*R{ let k=Int((atan2(Double(y),Double(x))+Double.pi)/(Double.pi/4)) % 8; off[k].append((x,y)); if x==0&&y==0{for j in 0..<8 where j != k{off[j].append((0,0))}}}} }
px.withUnsafeMutableBufferPointer{ P in mask.withUnsafeBufferPointer{ M in src.withUnsafeBufferPointer{ S in
 let P=P
 DispatchQueue.concurrentPerform(iterations:H){ y in for x in 0..<W{ let i=(y*W+x)*4
  let al=M[y*W+x]; if al<0.01{P[i]=0;P[i+1]=0;P[i+2]=0;P[i+3]=0;continue}
  var or=Float(S[i]),og=Float(S[i+1]),ob=Float(S[i+2])
  if R>0 { var tr:Float=0,tg:Float=0,tb:Float=0,tw:Float=0
   for k in 0..<8{var r:Float=0,g:Float=0,b:Float=0,q:Float=0,n:Float=0
    for (dx,dy) in off[k]{let X=x+dx,Y=y+dy;if X<0||Y<0||X>=W||Y>=H{continue};if M[Y*W+X]<0.5&&al>0.5{continue};let j=(Y*W+X)*4;let cr=Float(S[j]),cg=Float(S[j+1]),cb=Float(S[j+2]);r+=cr;g+=cg;b+=cb;q+=cr*cr+cg*cg+cb*cb;n+=1}
    if n<1{continue};r/=n;g/=n;b/=n;let v=max(0,q/n-r*r-g*g-b*b);let z=1+v/60;let w=1/(z*z*z*z);tr+=r*w;tg+=g*w;tb+=b*w;tw+=w}
   if tw>0{or=tr/tw;og=tg/tw;ob=tb/tw} }
  let l=0.3*or+0.59*og+0.11*ob, sat:Float=R>0 ? 1.3:1
  func f(_ c:Float)->UInt8{var v=(l+(c-l)*sat)/255; if R>0{v=v+0.12*(v-0.5)*4*v*(1-v)*2};return UInt8(max(0,min(255,v*255*al)))}
  P[i]=f(or);P[i+1]=f(og);P[i+2]=f(ob);P[i+3]=UInt8(al*255) }}}}}
let cg=CGContext(data:&px,width:W,height:H,bitsPerComponent:8,bytesPerRow:W*4,space:cs,bitmapInfo:CGImageAlphaInfo.premultipliedLast.rawValue)!.makeImage()!
let d=CGImageDestinationCreateWithURL(URL(fileURLWithPath:a[2]) as CFURL,UTType.png.identifier as CFString,1,nil)!
CGImageDestinationAddImage(d,cg,nil);CGImageDestinationFinalize(d)
