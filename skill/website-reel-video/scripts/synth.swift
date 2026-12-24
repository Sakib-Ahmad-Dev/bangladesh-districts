// synth <events.txt> <out.wav> <seconds> : plays "time status d1 d2" lines on the Mac's own sampled instruments, offline
import AVFoundation
let a=CommandLine.arguments,sr=48000.0,total=AVAudioFramePosition(Double(a[3])!*sr)
var ev=try! String(contentsOfFile:a[1],encoding:.utf8).split(separator:"\n").map{l->(Double,UInt8,UInt8,UInt8) in let p=l.split(separator:" ");return(Double(p[0])!,UInt8(p[1])!,UInt8(p[2])!,UInt8(p[3])!)}
ev.sort{$0.0<$1.0}
let e=AVAudioEngine(),d=AudioComponentDescription(componentType:kAudioUnitType_MusicDevice,componentSubType:kAudioUnitSubType_DLSSynth,componentManufacturer:kAudioUnitManufacturer_Apple,componentFlags:0,componentFlagsMask:0)
let s=AVAudioUnitMIDIInstrument(audioComponentDescription:d),r=AVAudioUnitReverb();r.loadFactoryPreset(.mediumHall);r.wetDryMix=20
let f=AVAudioFormat(standardFormatWithSampleRate:sr,channels:2)!
e.attach(s);e.attach(r);e.connect(s,to:r,format:f);e.connect(r,to:e.mainMixerNode,format:f)
try! e.enableManualRenderingMode(.offline,format:f,maximumFrameCount:128);try! e.start()
let o=try! AVAudioFile(forWriting:URL(fileURLWithPath:a[2]),settings:[AVFormatIDKey:kAudioFormatLinearPCM,AVSampleRateKey:sr,AVNumberOfChannelsKey:2,AVLinearPCMBitDepthKey:24])
let b=AVAudioPCMBuffer(pcmFormat:e.manualRenderingFormat,frameCapacity:128)!;var i=0
while e.manualRenderingSampleTime<total{let t=Double(e.manualRenderingSampleTime)/sr
 while i<ev.count&&ev[i].0<=t{let x=ev[i];if x.1&0xF0==0xC0{s.sendMIDIEvent(x.1,data1:x.2)}else{s.sendMIDIEvent(x.1,data1:x.2,data2:x.3)};i+=1}
 let k=try! e.renderOffline(128,to:b);if k == .success{try! o.write(from:b)}else{print("render",k.rawValue);break}}
