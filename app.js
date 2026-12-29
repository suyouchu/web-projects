/*! @tonejs/midi 2.0.28
[The MIT License](http://opensource.org/licenses/MIT)

Copyright © 2016 Yotam Mann

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
!function(t,e){if("object"==typeof exports&&"object"==typeof module)module.exports=e();else if("function"==typeof define&&define.amd)define([],e);else{var r=e();for(var n in r)("object"==typeof exports?exports:t)[n]=r[n]}}("undefined"!=typeof self?self:this,(function(){return(()=>{var t={507:(t,e,r)=>{"use strict";function n(t){var e=[];return i(t,e),e}function i(t,e){for(var r=0;r<t.length;r++){var n=t[r];Array.isArray(n)?i(n,e):e.push(n)}}r.r(e),r.d(e,{flatten:()=>n})},289:(t,e,r)=>{e.parseMidi=r(666),e.writeMidi=r(865)},666:t=>{function e(t){for(var e,n=new r(t),i=[];!n.eof();){var a=o();i.push(a)}return i;function o(){var t={};t.deltaTime=n.readVarInt();var r=n.readUInt8();if(240==(240&r)){if(255!==r){if(240==r)return t.type="sysEx",a=n.readVarInt(),t.data=n.readBytes(a),t;if(247==r)return t.type="endSysEx",a=n.readVarInt(),t.data=n.readBytes(a),t;throw"Unrecognised MIDI event type byte: "+r}t.meta=!0;var i=n.readUInt8(),a=n.readVarInt();switch(i){case 0:if(t.type="sequenceNumber",2!==a)throw"Expected length for sequenceNumber event is 2, got "+a;return t.number=n.readUInt16(),t;case 1:return t.type="text",t.text=n.readString(a),t;case 2:return t.type="copyrightNotice",t.text=n.readString(a),t;case 3:return t.type="trackName",t.text=n.readString(a),t;case 4:return t.type="instrumentName",t.text=n.readString(a),t;case 5:return t.type="lyrics",t.text=n.readString(a),t;case 6:return t.type="marker",t.text=n.readString(a),t;case 7:return t.type="cuePoint",t.text=n.readString(a),t;case 32:if(t.type="channelPrefix",1!=a)throw"Expected length for channelPrefix event is 1, got "+a;return t.channel=n.readUInt8(),t;case 33:if(t.type="portPrefix",1!=a)throw"Expected length for portPrefix event is 1, got "+a;return t.port=n.readUInt8(),t;case 47:if(t.type="endOfTrack",0!=a)throw"Expected length for endOfTrack event is 0, got "+a;return t;case 81:if(t.type="setTempo",3!=a)throw"Expected length for setTempo event is 3, got "+a;return t.microsecondsPerBeat=n.readUInt24(),t;case 84:if(t.type="smpteOffset",5!=a)throw"Expected length for smpteOffset event is 5, got "+a;var o=n.readUInt8();return t.frameRate={0:24,32:25,64:29,96:30}[96&o],t.hour=31&o,t.min=n.readUInt8(),t.sec=n.readUInt8(),t.frame=n.readUInt8(),t.subFrame=n.readUInt8(),t;case 88:if(t.type="timeSignature",4!=a)throw"Expected length for timeSignature event is 4, got "+a;return t.numerator=n.readUInt8(),t.denominator=1<<n.readUInt8(),t.metronome=n.readUInt8(),t.thirtyseconds=n.readUInt8(),t;case 89:if(t.type="keySignature",2!=a)throw"Expected length for keySignature event is 2, got "+a;return t.key=n.readInt8(),t.scale=n.readUInt8(),t;case 127:return t.type="sequencerSpecific",t.data=n.readBytes(a),t;default:return t.type="unknownMeta",t.data=n.readBytes(a),t.metatypeByte=i,t}}else{var s;if(0==(128&r)){if(null===e)throw"Running status byte encountered before status byte";s=r,r=e,t.running=!0}else s=n.readUInt8(),e=r;var c=r>>4;switch(t.channel=15&r,c){case 8:return t.type="noteOff",t.noteNumber=s,t.velocity=n.readUInt8(),t;case 9:var u=n.readUInt8();return t.type=0===u?"noteOff":"noteOn",t.noteNumber=s,t.velocity=u,0===u&&(t.byte9=!0),t;case 10:return t.type="noteAftertouch",t.noteNumber=s,t.amount=n.readUInt8(),t;case 11:return t.type="controller",t.controllerType=s,t.value=n.readUInt8(),t;case 12:return t.type="programChange",t.programNumber=s,t;case 13:return t.type="channelAftertouch",t.amount=s,t;case 14:return t.type="pitchBend",t.value=s+(n.readUInt8()<<7)-8192,t;default:throw"Unrecognised MIDI event type: "+c}}}}function r(t){this.buffer=t,this.bufferLen=this.buffer.length,this.pos=0}r.prototype.eof=function(){return this.pos>=this.bufferLen},r.prototype.readUInt8=function(){var t=this.buffer[this.pos];return this.pos+=1,t},r.prototype.readInt8=function(){var t=this.readUInt8();return 128&t?t-256:t},r.prototype.readUInt16=function(){return(this.readUInt8()<<8)+this.readUInt8()},r.prototype.readInt16=function(){var t=this.readUInt16();return 32768&t?t-65536:t},r.prototype.readUInt24=function(){return(this.readUInt8()<<16)+(this.readUInt8()<<8)+this.readUInt8()},r.prototype.readInt24=function(){var t=this.readUInt24();return 8388608&t?t-16777216:t},r.prototype.readUInt32=function(){return(this.readUInt8()<<24)+(this.readUInt8()<<16)+(this.readUInt8()<<8)+this.readUInt8()},r.prototype.readBytes=function(t){var e=this.buffer.slice(this.pos,this.pos+t);return this.pos+=t,e},r.prototype.readString=function(t){var e=this.readBytes(t);return String.fromCharCode.apply(null,e)},r.prototype.readVarInt=function(){for(var t=0;!this.eof();){var e=this.readUInt8();if(!(128&e))return t+e;t+=127&e,t<<=7}return t},r.prototype.readChunk=function(){var t=this.readString(4),e=this.readUInt32();return{id:t,length:e,data:this.readBytes(e)}},t.exports=function(t){var n=new r(t),i=n.readChunk();if("MThd"!=i.id)throw"Bad MIDI file.  Expected 'MHdr', got: '"+i.id+"'";for(var a=function(t){var e=new r(t),n={format:e.readUInt16(),numTracks:e.readUInt16()},i=e.readUInt16();return 32768&i?(n.framesPerSecond=256-(i>>8),n.ticksPerFrame=255&i):n.ticksPerBeat=i,n}(i.data),o=[],s=0;!n.eof()&&s<a.numTracks;s++){var c=n.readChunk();if("MTrk"!=c.id)throw"Bad MIDI file.  Expected 'MTrk', got: '"+c.id+"'";var u=e(c.data);o.push(u)}return{header:a,tracks:o}}},865:t=>{function e(t,e,i){var a,o=new n,s=e.length,c=null;for(a=0;a<s;a++)!1!==i.running&&(i.running||e[a].running)||(c=null),c=r(o,e[a],c,i.useByte9ForNoteOff);t.writeChunk("MTrk",o.buffer)}function r(t,e,r,n){var i=e.type,a=e.deltaTime,o=e.text||"",s=e.data||[],c=null;switch(t.writeVarInt(a),i){case"sequenceNumber":t.writeUInt8(255),t.writeUInt8(0),t.writeVarInt(2),t.writeUInt16(e.number);break;case"text":t.writeUInt8(255),t.writeUInt8(1),t.writeVarInt(o.length),t.writeString(o);break;case"copyrightNotice":t.writeUInt8(255),t.writeUInt8(2),t.writeVarInt(o.length),t.writeString(o);break;case"trackName":t.writeUInt8(255),t.writeUInt8(3),t.writeVarInt(o.length),t.writeString(o);break;case"instrumentName":t.writeUInt8(255),t.writeUInt8(4),t.writeVarInt(o.length),t.writeString(o);break;case"lyrics":t.writeUInt8(255),t.writeUInt8(5),t.writeVarInt(o.length),t.writeString(o);break;case"marker":t.writeUInt8(255),t.writeUInt8(6),t.writeVarInt(o.length),t.writeString(o);break;case"cuePoint":t.writeUInt8(255),t.writeUInt8(7),t.writeVarInt(o.length),t.writeString(o);break;case"channelPrefix":t.writeUInt8(255),t.writeUInt8(32),t.writeVarInt(1),t.writeUInt8(e.channel);break;case"portPrefix":t.writeUInt8(255),t.writeUInt8(33),t.writeVarInt(1),t.writeUInt8(e.port);break;case"endOfTrack":t.writeUInt8(255),t.writeUInt8(47),t.writeVarInt(0);break;case"setTempo":t.writeUInt8(255),t.writeUInt8(81),t.writeVarInt(3),t.writeUInt24(e.microsecondsPerBeat);break;case"smpteOffset":t.writeUInt8(255),t.writeUInt8(84),t.writeVarInt(5);var u=31&e.hour|{24:0,25:32,29:64,30:96}[e.frameRate];t.writeUInt8(u),t.writeUInt8(e.min),t.writeUInt8(e.sec),t.writeUInt8(e.frame),t.writeUInt8(e.subFrame);break;case"timeSignature":t.writeUInt8(255),t.writeUInt8(88),t.writeVarInt(4),t.writeUInt8(e.numerator);var h=255&Math.floor(Math.log(e.denominator)/Math.LN2);t.writeUInt8(h),t.writeUInt8(e.metronome),t.writeUInt8(e.thirtyseconds||8);break;case"keySignature":t.writeUInt8(255),t.writeUInt8(89),t.writeVarInt(2),t.writeInt8(e.key),t.writeUInt8(e.scale);break;case"sequencerSpecific":t.writeUInt8(255),t.writeUInt8(127),t.writeVarInt(s.length),t.writeBytes(s);break;case"unknownMeta":null!=e.metatypeByte&&(t.writeUInt8(255),t.writeUInt8(e.metatypeByte),t.writeVarInt(s.length),t.writeBytes(s));break;case"sysEx":t.writeUInt8(240),t.writeVarInt(s.length),t.writeBytes(s);break;case"endSysEx":t.writeUInt8(247),t.writeVarInt(s.length),t.writeBytes(s);break;case"noteOff":(c=(!1!==n&&e.byte9||n&&0==e.velocity?144:128)|e.channel)!==r&&t.writeUInt8(c),t.writeUInt8(e.noteNumber),t.writeUInt8(e.velocity);break;case"noteOn":(c=144|e.channel)!==r&&t.writeUInt8(c),t.writeUInt8(e.noteNumber),t.writeUInt8(e.velocity);break;case"noteAftertouch":(c=160|e.channel)!==r&&t.writeUInt8(c),t.writeUInt8(e.noteNumber),t.writeUInt8(e.amount);break;case"controller":(c=176|e.channel)!==r&&t.writeUInt8(c),t.writeUInt8(e.controllerType),t.writeUInt8(e.value);break;case"programChange":(c=192|e.channel)!==r&&t.writeUInt8(c),t.writeUInt8(e.programNumber);break;case"channelAftertouch":(c=208|e.channel)!==r&&t.writeUInt8(c),t.writeUInt8(e.amount);break;case"pitchBend":(c=224|e.channel)!==r&&t.writeUInt8(c);var f=8192+e.value,p=127&f,l=f>>7&127;t.writeUInt8(p),t.writeUInt8(l);break;default:throw"Unrecognized event type: "+i}return c}function n(){this.buffer=[]}n.prototype.writeUInt8=function(t){this.buffer.push(255&t)},n.prototype.writeInt8=n.prototype.writeUInt8,n.prototype.writeUInt16=function(t){var e=t>>8&255,r=255&t;this.writeUInt8(e),this.writeUInt8(r)},n.prototype.writeInt16=n.prototype.writeUInt16,n.prototype.writeUInt24=function(t){var e=t>>16&255,r=t>>8&255,n=255&t;this.writeUInt8(e),this.writeUInt8(r),this.writeUInt8(n)},n.prototype.writeInt24=n.prototype.writeUInt24,n.prototype.writeUInt32=function(t){var e=t>>24&255,r=t>>16&255,n=t>>8&255,i=255&t;this.writeUInt8(e),this.writeUInt8(r),this.writeUInt8(n),this.writeUInt8(i)},n.prototype.writeInt32=n.prototype.writeUInt32,n.prototype.writeBytes=function(t){this.buffer=this.buffer.concat(Array.prototype.slice.call(t,0))},n.prototype.writeString=function(t){var e,r=t.length,n=[];for(e=0;e<r;e++)n.push(t.codePointAt(e));this.writeBytes(n)},n.prototype.writeVarInt=function(t){if(t<0)throw"Cannot write negative variable-length integer";if(t<=127)this.writeUInt8(t);else{var e=t,r=[];for(r.push(127&e),e>>=7;e;){var n=127&e|128;r.push(n),e>>=7}this.writeBytes(r.reverse())}},n.prototype.writeChunk=function(t,e){this.writeString(t),this.writeUInt32(e.length),this.writeBytes(e)},t.exports=function(t,r){if("object"!=typeof t)throw"Invalid MIDI data";r=r||{};var i,a=t.header||{},o=t.tracks||[],s=o.length,c=new n;for(function(t,e,r){var i=null==e.format?1:e.format,a=128;e.timeDivision?a=e.timeDivision:e.ticksPerFrame&&e.framesPerSecond?a=-(255&e.framesPerSecond)<<8|255&e.ticksPerFrame:e.ticksPerBeat&&(a=32767&e.ticksPerBeat);var o=new n;o.writeUInt16(i),o.writeUInt16(r),o.writeUInt16(a),t.writeChunk("MThd",o.buffer)}(c,a,s),i=0;i<s;i++)e(c,o[i],r);return c.buffer}},805:(t,e)=>{"use strict";function r(t,e,r){void 0===r&&(r="ticks");var n=0,i=t.length,a=i;if(i>0&&t[i-1][r]<=e)return i-1;for(;n<a;){var o=Math.floor(n+(a-n)/2),s=t[o],c=t[o+1];if(s[r]===e){for(var u=o;u<t.length;u++)t[u][r]===e&&(o=u);return o}if(s[r]<e&&c[r]>e)return o;s[r]>e?a=o:s[r]<e&&(n=o+1)}return-1}Object.defineProperty(e,"__esModule",{value:!0}),e.insert=e.search=void 0,e.search=r,e.insert=function(t,e,n){if(void 0===n&&(n="ticks"),t.length){var i=r(t,e[n],n);t.splice(i+1,0,e)}else t.push(e)}},543:(t,e)=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ControlChange=e.controlChangeIds=e.controlChangeNames=void 0,e.controlChangeNames={1:"modulationWheel",2:"breath",4:"footController",5:"portamentoTime",7:"volume",8:"balance",10:"pan",64:"sustain",65:"portamentoTime",66:"sostenuto",67:"softPedal",68:"legatoFootswitch",84:"portamentoControl"},e.controlChangeIds=Object.keys(e.controlChangeNames).reduce((function(t,r){return t[e.controlChangeNames[r]]=r,t}),{});var r=new WeakMap,n=new WeakMap,i=function(){function t(t,e){r.set(this,e),n.set(this,t.controllerType),this.ticks=t.absoluteTime,this.value=t.value}return Object.defineProperty(t.prototype,"number",{get:function(){return n.get(this)},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"name",{get:function(){return e.controlChangeNames[this.number]?e.controlChangeNames[this.number]:null},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"time",{get:function(){return r.get(this).ticksToSeconds(this.ticks)},set:function(t){var e=r.get(this);this.ticks=e.secondsToTicks(t)},enumerable:!1,configurable:!0}),t.prototype.toJSON=function(){return{number:this.number,ticks:this.ticks,time:this.time,value:this.value}},t}();e.ControlChange=i},906:(t,e,r)=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.createControlChanges=void 0;var n=r(543);e.createControlChanges=function(){return new Proxy({},{get:function(t,e){return t[e]?t[e]:n.controlChangeIds.hasOwnProperty(e)?t[n.controlChangeIds[e]]:void 0},set:function(t,e,r){return n.controlChangeIds.hasOwnProperty(e)?t[n.controlChangeIds[e]]=r:t[e]=r,!0}})}},54:function(t,e,r){"use strict";var n=this&&this.__spreadArray||function(t,e,r){if(r||2===arguments.length)for(var n,i=0,a=e.length;i<a;i++)!n&&i in e||(n||(n=Array.prototype.slice.call(e,0,i)),n[i]=e[i]);return t.concat(n||Array.prototype.slice.call(e))};Object.defineProperty(e,"__esModule",{value:!0}),e.encode=void 0;var i=r(289),a=r(535),o=r(507);function s(t,e){return{absoluteTime:t.ticks,channel:e,controllerType:t.number,deltaTime:0,type:"controller",value:Math.floor(127*t.value)}}function c(t){return{absoluteTime:0,channel:t.channel,deltaTime:0,programNumber:t.instrument.number,type:"programChange"}}e.encode=function(t){var e={header:{format:1,numTracks:t.tracks.length+1,ticksPerBeat:t.header.ppq},tracks:n([n(n(n(n([{absoluteTime:0,deltaTime:0,meta:!0,text:t.header.name,type:"trackName"}],t.header.keySignatures.map((function(t){return function(t){var e=a.keySignatureKeys.indexOf(t.key);return{absoluteTime:t.ticks,deltaTime:0,key:e+7,meta:!0,scale:"major"===t.scale?0:1,type:"keySignature"}}(t)})),!0),t.header.meta.map((function(t){return{absoluteTime:(e=t).ticks,deltaTime:0,meta:!0,text:e.text,type:e.type};var e})),!0),t.header.tempos.map((function(t){return function(t){return{absoluteTime:t.ticks,deltaTime:0,meta:!0,microsecondsPerBeat:Math.floor(6e7/t.bpm),type:"setTempo"}}(t)})),!0),t.header.timeSignatures.map((function(t){return function(t){return{absoluteTime:t.ticks,deltaTime:0,denominator:t.timeSignature[1],meta:!0,metronome:24,numerator:t.timeSignature[0],thirtyseconds:8,type:"timeSignature"}}(t)})),!0)],t.tracks.map((function(t){return n(n(n([(e=t.name,{absoluteTime:0,deltaTime:0,meta:!0,text:e,type:"trackName"}),c(t)],function(t){return(0,o.flatten)(t.notes.map((function(e){return function(t,e){return[{absoluteTime:t.ticks,channel:e,deltaTime:0,noteNumber:t.midi,type:"noteOn",velocity:Math.floor(127*t.velocity)},{absoluteTime:t.ticks+t.durationTicks,channel:e,deltaTime:0,noteNumber:t.midi,type:"noteOff",velocity:Math.floor(127*t.noteOffVelocity)}]}(e,t.channel)})))}(t),!0),function(t){for(var e=[],r=0;r<127;r++)t.controlChanges.hasOwnProperty(r)&&t.controlChanges[r].forEach((function(r){e.push(s(r,t.channel))}));return e}(t),!0),function(t){var e=[];return t.pitchBends.forEach((function(r){e.push(function(t,e){return{absoluteTime:t.ticks,channel:e,deltaTime:0,type:"pitchBend",value:t.value}}(r,t.channel))})),e}(t),!0);var e})),!0)};return e.tracks=e.tracks.map((function(t){t=t.sort((function(t,e){return t.absoluteTime-e.absoluteTime}));var e=0;return t.forEach((function(t){t.deltaTime=t.absoluteTime-e,e=t.absoluteTime,delete t.absoluteTime})),t.push({deltaTime:0,meta:!0,type:"endOfTrack"}),t})),new Uint8Array((0,i.writeMidi)(e))}},535:(t,e,r)=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Header=e.keySignatureKeys=void 0;var n=r(805),i=new WeakMap;e.keySignatureKeys=["Cb","Gb","Db","Ab","Eb","Bb","F","C","G","D","A","E","B","F#","C#"];var a=function(){function t(t){var r=this;if(this.tempos=[],this.timeSignatures=[],this.keySignatures=[],this.meta=[],this.name="",i.set(this,480),t){i.set(this,t.header.ticksPerBeat),t.tracks.forEach((function(t){t.forEach((function(t){t.meta&&("timeSignature"===t.type?r.timeSignatures.push({ticks:t.absoluteTime,timeSignature:[t.numerator,t.denominator]}):"setTempo"===t.type?r.tempos.push({bpm:6e7/t.microsecondsPerBeat,ticks:t.absoluteTime}):"keySignature"===t.type&&r.keySignatures.push({key:e.keySignatureKeys[t.key+7],scale:0===t.scale?"major":"minor",ticks:t.absoluteTime}))}))}));var n=0;t.tracks[0].forEach((function(t){n+=t.deltaTime,t.meta&&("trackName"===t.type?r.name=t.text:"text"!==t.type&&"cuePoint"!==t.type&&"marker"!==t.type&&"lyrics"!==t.type||r.meta.push({text:t.text,ticks:n,type:t.type}))})),this.update()}}return t.prototype.update=function(){var t=this,e=0,r=0;this.tempos.sort((function(t,e){return t.ticks-e.ticks})),this.tempos.forEach((function(n,i){var a=i>0?t.tempos[i-1].bpm:t.tempos[0].bpm,o=n.ticks/t.ppq-r,s=60/a*o;n.time=s+e,e=n.time,r+=o})),this.timeSignatures.sort((function(t,e){return t.ticks-e.ticks})),this.timeSignatures.forEach((function(e,r){var n=r>0?t.timeSignatures[r-1]:t.timeSignatures[0],i=(e.ticks-n.ticks)/t.ppq/n.timeSignature[0]/(n.timeSignature[1]/4);n.measures=n.measures||0,e.measures=i+n.measures}))},t.prototype.ticksToSeconds=function(t){var e=(0,n.search)(this.tempos,t);if(-1!==e){var r=this.tempos[e],i=r.time,a=(t-r.ticks)/this.ppq;return i+60/r.bpm*a}return t/this.ppq*.5},t.prototype.ticksToMeasures=function(t){var e=(0,n.search)(this.timeSignatures,t);if(-1!==e){var r=this.timeSignatures[e],i=(t-r.ticks)/this.ppq;return r.measures+i/(r.timeSignature[0]/r.timeSignature[1])/4}return t/this.ppq/4},Object.defineProperty(t.prototype,"ppq",{get:function(){return i.get(this)},enumerable:!1,configurable:!0}),t.prototype.secondsToTicks=function(t){var e=(0,n.search)(this.tempos,t,"time");if(-1!==e){var r=this.tempos[e],i=(t-r.time)/(60/r.bpm);return Math.round(r.ticks+i*this.ppq)}var a=t/.5;return Math.round(a*this.ppq)},t.prototype.toJSON=function(){return{keySignatures:this.keySignatures,meta:this.meta,name:this.name,ppq:this.ppq,tempos:this.tempos.map((function(t){return{bpm:t.bpm,ticks:t.ticks}})),timeSignatures:this.timeSignatures}},t.prototype.fromJSON=function(t){this.name=t.name,this.tempos=t.tempos.map((function(t){return Object.assign({},t)})),this.timeSignatures=t.timeSignatures.map((function(t){return Object.assign({},t)})),this.keySignatures=t.keySignatures.map((function(t){return Object.assign({},t)})),this.meta=t.meta.map((function(t){return Object.assign({},t)})),i.set(this,t.ppq),this.update()},t.prototype.setTempo=function(t){this.tempos=[{bpm:t,ticks:0}],this.update()},t}();e.Header=a},362:(t,e,r)=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Instrument=void 0;var n=r(438),i=new WeakMap,a=function(){function t(t,e){if(this.number=0,i.set(this,e),this.number=0,t){var r=t.find((function(t){return"programChange"===t.type}));r&&(this.number=r.programNumber)}}return Object.defineProperty(t.prototype,"name",{get:function(){return this.percussion?n.DrumKitByPatchID[this.number]:n.instrumentByPatchID[this.number]},set:function(t){var e=n.instrumentByPatchID.indexOf(t);-1!==e&&(this.number=e)},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"family",{get:function(){return this.percussion?"drums":n.InstrumentFamilyByID[Math.floor(this.number/8)]},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"percussion",{get:function(){return 9===i.get(this).channel},enumerable:!1,configurable:!0}),t.prototype.toJSON=function(){return{family:this.family,number:this.number,name:this.name}},t.prototype.fromJSON=function(t){this.number=t.number},t}();e.Instrument=a},438:(t,e)=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.DrumKitByPatchID=e.InstrumentFamilyByID=e.instrumentByPatchID=void 0,e.instrumentByPatchID=["acoustic grand piano","bright acoustic piano","electric grand piano","honky-tonk piano","electric piano 1","electric piano 2","harpsichord","clavi","celesta","glockenspiel","music box","vibraphone","marimba","xylophone","tubular bells","dulcimer","drawbar organ","percussive organ","rock organ","church organ","reed organ","accordion","harmonica","tango accordion","acoustic guitar (nylon)","acoustic guitar (steel)","electric guitar (jazz)","electric guitar (clean)","electric guitar (muted)","overdriven guitar","distortion guitar","guitar harmonics","acoustic bass","electric bass (finger)","electric bass (pick)","fretless bass","slap bass 1","slap bass 2","synth bass 1","synth bass 2","violin","viola","cello","contrabass","tremolo strings","pizzicato strings","orchestral harp","timpani","string ensemble 1","string ensemble 2","synthstrings 1","synthstrings 2","choir aahs","voice oohs","synth voice","orchestra hit","trumpet","trombone","tuba","muted trumpet","french horn","brass section","synthbrass 1","synthbrass 2","soprano sax","alto sax","tenor sax","baritone sax","oboe","english horn","bassoon","clarinet","piccolo","flute","recorder","pan flute","blown bottle","shakuhachi","whistle","ocarina","lead 1 (square)","lead 2 (sawtooth)","lead 3 (calliope)","lead 4 (chiff)","lead 5 (charang)","lead 6 (voice)","lead 7 (fifths)","lead 8 (bass + lead)","pad 1 (new age)","pad 2 (warm)","pad 3 (polysynth)","pad 4 (choir)","pad 5 (bowed)","pad 6 (metallic)","pad 7 (halo)","pad 8 (sweep)","fx 1 (rain)","fx 2 (soundtrack)","fx 3 (crystal)","fx 4 (atmosphere)","fx 5 (brightness)","fx 6 (goblins)","fx 7 (echoes)","fx 8 (sci-fi)","sitar","banjo","shamisen","koto","kalimba","bag pipe","fiddle","shanai","tinkle bell","agogo","steel drums","woodblock","taiko drum","melodic tom","synth drum","reverse cymbal","guitar fret noise","breath noise","seashore","bird tweet","telephone ring","helicopter","applause","gunshot"],e.InstrumentFamilyByID=["piano","chromatic percussion","organ","guitar","bass","strings","ensemble","brass","reed","pipe","synth lead","synth pad","synth effects","world","percussive","sound effects"],e.DrumKitByPatchID={0:"standard kit",8:"room kit",16:"power kit",24:"electronic kit",25:"tr-808 kit",32:"jazz kit",40:"brush kit",48:"orchestra kit",56:"sound fx kit"}},233:function(t,e,r){"use strict";var n=this&&this.__awaiter||function(t,e,r,n){return new(r||(r=Promise))((function(i,a){function o(t){try{c(n.next(t))}catch(t){a(t)}}function s(t){try{c(n.throw(t))}catch(t){a(t)}}function c(t){var e;t.done?i(t.value):(e=t.value,e instanceof r?e:new r((function(t){t(e)}))).then(o,s)}c((n=n.apply(t,e||[])).next())}))},i=this&&this.__generator||function(t,e){var r,n,i,a,o={label:0,sent:function(){if(1&i[0])throw i[1];return i[1]},trys:[],ops:[]};return a={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(a[Symbol.iterator]=function(){return this}),a;function s(a){return function(s){return function(a){if(r)throw new TypeError("Generator is already executing.");for(;o;)try{if(r=1,n&&(i=2&a[0]?n.return:a[0]?n.throw||((i=n.return)&&i.call(n),0):n.next)&&!(i=i.call(n,a[1])).done)return i;switch(n=0,i&&(a=[2&a[0],i.value]),a[0]){case 0:case 1:i=a;break;case 4:return o.label++,{value:a[1],done:!1};case 5:o.label++,n=a[1],a=[0];continue;case 7:a=o.ops.pop(),o.trys.pop();continue;default:if(!((i=(i=o.trys).length>0&&i[i.length-1])||6!==a[0]&&2!==a[0])){o=0;continue}if(3===a[0]&&(!i||a[1]>i[0]&&a[1]<i[3])){o.label=a[1];break}if(6===a[0]&&o.label<i[1]){o.label=i[1],i=a;break}if(i&&o.label<i[2]){o.label=i[2],o.ops.push(a);break}i[2]&&o.ops.pop(),o.trys.pop();continue}a=e.call(t,o)}catch(t){a=[6,t],n=0}finally{r=i=0}if(5&a[0])throw a[1];return{value:a[0]?a[1]:void 0,done:!0}}([a,s])}}};Object.defineProperty(e,"__esModule",{value:!0}),e.Header=e.Track=e.Midi=void 0;var a=r(289),o=r(535),s=r(334),c=r(54),u=function(){function t(t){var e=this,r=null;if(t){var n=t instanceof ArrayBuffer?new Uint8Array(t):t;(r=(0,a.parseMidi)(n)).tracks.forEach((function(t){var e=0;t.forEach((function(t){e+=t.deltaTime,t.absoluteTime=e}))})),r.tracks=function(t){for(var e=[],r=0;r<t.length;r++)for(var n=e.length,i=new Map,a=Array(16).fill(0),o=0,s=t[r];o<s.length;o++){var c=s[o],u=n,h=c.channel;if(void 0!==h){"programChange"===c.type&&(a[h]=c.programNumber);var f=a[h],p="".concat(f," ").concat(h);i.has(p)?u=i.get(p):(u=n+i.size,i.set(p,u))}e[u]||e.push([]),e[u].push(c)}return e}(r.tracks)}this.header=new o.Header(r),this.tracks=[],t&&(this.tracks=r.tracks.map((function(t){return new s.Track(t,e.header)})),1===r.header.format&&0===this.tracks[0].duration&&this.tracks.shift())}return t.fromUrl=function(e){return n(this,void 0,void 0,(function(){var r;return i(this,(function(n){switch(n.label){case 0:return[4,fetch(e)];case 1:return(r=n.sent()).ok?[4,r.arrayBuffer()]:[3,3];case 2:return[2,new t(n.sent())];case 3:throw new Error("Could not load '".concat(e,"'"))}}))}))},Object.defineProperty(t.prototype,"name",{get:function(){return this.header.name},set:function(t){this.header.name=t},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"duration",{get:function(){var t=this.tracks.map((function(t){return t.duration}));return Math.max.apply(Math,t)},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"durationTicks",{get:function(){var t=this.tracks.map((function(t){return t.durationTicks}));return Math.max.apply(Math,t)},enumerable:!1,configurable:!0}),t.prototype.addTrack=function(){var t=new s.Track(void 0,this.header);return this.tracks.push(t),t},t.prototype.toArray=function(){return(0,c.encode)(this)},t.prototype.toJSON=function(){return{header:this.header.toJSON(),tracks:this.tracks.map((function(t){return t.toJSON()}))}},t.prototype.fromJSON=function(t){var e=this;this.header=new o.Header,this.header.fromJSON(t.header),this.tracks=t.tracks.map((function(t){var r=new s.Track(void 0,e.header);return r.fromJSON(t),r}))},t.prototype.clone=function(){var e=new t;return e.fromJSON(this.toJSON()),e},t}();e.Midi=u;var h=r(334);Object.defineProperty(e,"Track",{enumerable:!0,get:function(){return h.Track}});var f=r(535);Object.defineProperty(e,"Header",{enumerable:!0,get:function(){return f.Header}})},518:(t,e)=>{"use strict";function r(t){return["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"][t%12]}Object.defineProperty(e,"__esModule",{value:!0}),e.Note=void 0;var n,i,a=(n=/^([a-g]{1}(?:b|#|x|bb)?)(-?[0-9]+)/i,i={cbb:-2,cb:-1,c:0,"c#":1,cx:2,dbb:0,db:1,d:2,"d#":3,dx:4,ebb:2,eb:3,e:4,"e#":5,ex:6,fbb:3,fb:4,f:5,"f#":6,fx:7,gbb:5,gb:6,g:7,"g#":8,gx:9,abb:7,ab:8,a:9,"a#":10,ax:11,bbb:9,bb:10,b:11,"b#":12,bx:13},function(t){var e=n.exec(t),r=e[1],a=e[2];return i[r.toLowerCase()]+12*(parseInt(a,10)+1)}),o=new WeakMap,s=function(){function t(t,e,r){o.set(this,r),this.midi=t.midi,this.velocity=t.velocity,this.noteOffVelocity=e.velocity,this.ticks=t.ticks,this.durationTicks=e.ticks-t.ticks}return Object.defineProperty(t.prototype,"name",{get:function(){return t=this.midi,e=Math.floor(t/12)-1,r(t)+e.toString();var t,e},set:function(t){this.midi=a(t)},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"octave",{get:function(){return Math.floor(this.midi/12)-1},set:function(t){var e=t-this.octave;this.midi+=12*e},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"pitch",{get:function(){return r(this.midi)},set:function(t){this.midi=12*(this.octave+1)+["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"].indexOf(t)},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"duration",{get:function(){var t=o.get(this);return t.ticksToSeconds(this.ticks+this.durationTicks)-t.ticksToSeconds(this.ticks)},set:function(t){var e=o.get(this).secondsToTicks(this.time+t);this.durationTicks=e-this.ticks},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"time",{get:function(){return o.get(this).ticksToSeconds(this.ticks)},set:function(t){var e=o.get(this);this.ticks=e.secondsToTicks(t)},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"bars",{get:function(){return o.get(this).ticksToMeasures(this.ticks)},enumerable:!1,configurable:!0}),t.prototype.toJSON=function(){return{duration:this.duration,durationTicks:this.durationTicks,midi:this.midi,name:this.name,ticks:this.ticks,time:this.time,velocity:this.velocity}},t}();e.Note=s},882:(t,e)=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.PitchBend=void 0;var r=new WeakMap,n=function(){function t(t,e){r.set(this,e),this.ticks=t.absoluteTime,this.value=t.value}return Object.defineProperty(t.prototype,"time",{get:function(){return r.get(this).ticksToSeconds(this.ticks)},set:function(t){var e=r.get(this);this.ticks=e.secondsToTicks(t)},enumerable:!1,configurable:!0}),t.prototype.toJSON=function(){return{ticks:this.ticks,time:this.time,value:this.value}},t}();e.PitchBend=n},334:(t,e,r)=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Track=void 0;var n=r(805),i=r(543),a=r(906),o=r(882),s=r(362),c=r(518),u=new WeakMap,h=function(){function t(t,e){var r=this;if(this.name="",this.notes=[],this.controlChanges=(0,a.createControlChanges)(),this.pitchBends=[],u.set(this,e),t){var n=t.find((function(t){return"trackName"===t.type}));this.name=n?n.text:""}if(this.instrument=new s.Instrument(t,this),this.channel=0,t){for(var i=t.filter((function(t){return"noteOn"===t.type})),o=t.filter((function(t){return"noteOff"===t.type})),c=function(){var t=i.shift();h.channel=t.channel;var e=o.findIndex((function(e){return e.noteNumber===t.noteNumber&&e.absoluteTime>=t.absoluteTime}));if(-1!==e){var r=o.splice(e,1)[0];h.addNote({durationTicks:r.absoluteTime-t.absoluteTime,midi:t.noteNumber,noteOffVelocity:r.velocity/127,ticks:t.absoluteTime,velocity:t.velocity/127})}},h=this;i.length;)c();t.filter((function(t){return"controller"===t.type})).forEach((function(t){r.addCC({number:t.controllerType,ticks:t.absoluteTime,value:t.value/127})})),t.filter((function(t){return"pitchBend"===t.type})).forEach((function(t){r.addPitchBend({ticks:t.absoluteTime,value:t.value/Math.pow(2,13)})}));var f=t.find((function(t){return"endOfTrack"===t.type}));this.endOfTrackTicks=void 0!==f?f.absoluteTime:void 0}}return t.prototype.addNote=function(t){var e=u.get(this),r=new c.Note({midi:0,ticks:0,velocity:1},{ticks:0,velocity:0},e);return Object.assign(r,t),(0,n.insert)(this.notes,r,"ticks"),this},t.prototype.addCC=function(t){var e=u.get(this),r=new i.ControlChange({controllerType:t.number},e);return delete t.number,Object.assign(r,t),Array.isArray(this.controlChanges[r.number])||(this.controlChanges[r.number]=[]),(0,n.insert)(this.controlChanges[r.number],r,"ticks"),this},t.prototype.addPitchBend=function(t){var e=u.get(this),r=new o.PitchBend({},e);return Object.assign(r,t),(0,n.insert)(this.pitchBends,r,"ticks"),this},Object.defineProperty(t.prototype,"duration",{get:function(){if(!this.notes.length)return 0;for(var t=this.notes[this.notes.length-1].time+this.notes[this.notes.length-1].duration,e=0;e<this.notes.length-1;e++){var r=this.notes[e].time+this.notes[e].duration;t<r&&(t=r)}return t},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"durationTicks",{get:function(){if(!this.notes.length)return 0;for(var t=this.notes[this.notes.length-1].ticks+this.notes[this.notes.length-1].durationTicks,e=0;e<this.notes.length-1;e++){var r=this.notes[e].ticks+this.notes[e].durationTicks;t<r&&(t=r)}return t},enumerable:!1,configurable:!0}),t.prototype.fromJSON=function(t){var e=this;for(var r in this.name=t.name,this.channel=t.channel,this.instrument=new s.Instrument(void 0,this),this.instrument.fromJSON(t.instrument),void 0!==t.endOfTrackTicks&&(this.endOfTrackTicks=t.endOfTrackTicks),t.controlChanges)t.controlChanges[r]&&t.controlChanges[r].forEach((function(t){e.addCC({number:t.number,ticks:t.ticks,value:t.value})}));t.notes.forEach((function(t){e.addNote({durationTicks:t.durationTicks,midi:t.midi,ticks:t.ticks,velocity:t.velocity})}))},t.prototype.toJSON=function(){for(var t={},e=0;e<127;e++)this.controlChanges.hasOwnProperty(e)&&(t[e]=this.controlChanges[e].map((function(t){return t.toJSON()})));var r={channel:this.channel,controlChanges:t,pitchBends:this.pitchBends.map((function(t){return t.toJSON()})),instrument:this.instrument.toJSON(),name:this.name,notes:this.notes.map((function(t){return t.toJSON()}))};return void 0!==this.endOfTrackTicks&&(r.endOfTrackTicks=this.endOfTrackTicks),r},t}();e.Track=h}},e={};function r(n){var i=e[n];if(void 0!==i)return i.exports;var a=e[n]={exports:{}};return t[n].call(a.exports,a,a.exports,r),a.exports}return r.d=(t,e)=>{for(var n in e)r.o(e,n)&&!r.o(t,n)&&Object.defineProperty(t,n,{enumerable:!0,get:e[n]})},r.o=(t,e)=>Object.prototype.hasOwnProperty.call(t,e),r.r=t=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(t,"__esModule",{value:!0})},r(233)})()}));
//# sourceMappingURL=Midi.js.map
;
const icons={
pulse:'M2 12h3l2-6 4 13 3-15 3 12 2-4h3',
list:'M3 5h13M3 10h9M3 15h6m11 1V8l2 1m-2 7a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0',
book:'M5 3h15v18H5zM9 3v18M3 8h3m-3 8h3m6-8h5',
moon:'M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9c0-4 6-4 6 0 0 3-3 2-3 5m0 3v.1',
sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',
silent:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
tune:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
heart:'M12 21 3 12C-3 4 8 0 12 7c4-7 15-3 9 5z',
chat:'M5 18C-3 10 5 3 12 3c13 0 14 17 0 17l-3-1-6 2zM8 11h.1m4 0h.1m4 0h.1',
listen:'M3 15v-3a9 9 0 0 1 18 0v3M3 13h4v8H5q-2 0-2-3zm18 0h-4v8h2q2 0 2-3z',
music:'M9 17V6l12-3v12M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0m12-3a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M9 9l12-3',
edit:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',
pause:'M7 5h2v14H7zm8 0h2v14h-2z'}
const icon=k=>'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.i)))
const $=s=>document.getElementById(s), modal=$('modal'),hint=$('hint'),vol={value:22}
const library=[
 {"composer":"巴赫","title":"C大调前奏曲","work":"BWV 846","mood":0,"scene":6,"artist":"Kimiko Ishizaka","type":"钢琴","sec":162.964898,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b6/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_01_Prelude_No._1_in_C_major%2C_BWV_846.ogg/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_01_Prelude_No._1_in_C_major%2C_BWV_846.ogg.mp3","pid":39449821},
 {"composer":"肖邦","title":"降E大调夜曲","work":"Op.9 №2","mood":1,"scene":1,"artist":"","type":"钢琴","sec":276.608,"url":"https://upload.wikimedia.org/wikipedia/commons/5/50/Nocturne_Op._9_no._2_in_E_flat_major.mp3","pid":67535725},
 {"composer":"贝多芬","title":"悲怆奏鸣曲 · 如歌的柔板","work":"Op.13 Ⅱ","mood":5,"scene":4,"artist":"","type":"钢琴","sec":298.253061,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/6/63/Beethoven%2C_Sonata_No._8_in_C_Minor_Pathetique%2C_Op._13_-_II._Adagio_cantabile.ogg/Beethoven%2C_Sonata_No._8_in_C_Minor_Pathetique%2C_Op._13_-_II._Adagio_cantabile.ogg.mp3","pid":22303637},
 {"composer":"勃拉姆斯","title":"第三交响曲 · 小快板","work":"Op.90 Ⅲ","mood":4,"scene":5,"artist":"Musopen Symphony Orchestra","type":"管弦乐","sec":370.037551,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b9/Brahms%2C_Symphony_No._3_in_F_Major%2C_Op._90_-_III._Poco_allegretto.ogg/Brahms%2C_Symphony_No._3_in_F_Major%2C_Op._90_-_III._Poco_allegretto.ogg.mp3","pid":22218160},
 {"composer":"肖邦","title":"雨滴前奏曲","work":"Op.28 №15","mood":0,"scene":8,"artist":"","type":"钢琴","sec":295.237417,"url":"https://upload.wikimedia.org/wikipedia/commons/f/fc/Prelude_Op._28_no._15.mp3","pid":67535672},
 {"composer":"格里格","title":"安妮特拉之舞","work":"Op.46 Ⅲ","mood":2,"scene":7,"artist":"Musopen Symphony Orchestra","type":"管弦乐","sec":239.694671,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/2/25/Grieg%2C_Peer_Gynt_Suite_No._1%2C_Op._46_-_III._Anitra%27s_Dance.ogg/Grieg%2C_Peer_Gynt_Suite_No._1%2C_Op._46_-_III._Anitra%27s_Dance.ogg.mp3","pid":22258713},
 {"composer":"巴赫","title":"哥德堡变奏曲 · 咏叹调","work":"BWV 988","mood":5,"scene":0,"artist":"","type":"钢琴","sec":287.098776,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/a/af/Bach%2C_Goldberg_Variations%2C_Aria_%28Musopen_version%29.ogg/Bach%2C_Goldberg_Variations%2C_Aria_%28Musopen_version%29.ogg.mp3","pid":22306742},
 {"composer":"斯美塔那","title":"沃尔塔瓦河","work":"我的祖国 Ⅱ","mood":1,"scene":4,"artist":"Musopen Symphony Orchestra","type":"管弦乐","sec":770.905351,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/3/39/Smetana%2C_M%C3%A1_vlast_-_Vltava_-_The_Moldau.ogg/Smetana%2C_M%C3%A1_vlast_-_Vltava_-_The_Moldau.ogg.mp3","pid":22276679},
 {"composer":"肖邦","title":"幻想即兴曲","work":"Op.66","mood":3,"scene":6,"artist":"","type":"钢琴","sec":326.887083,"url":"https://upload.wikimedia.org/wikipedia/commons/2/2b/Fantaisie_Impromptu_Op._66.mp3","pid":67535646},
 {"composer":"莫扎特","title":"费加罗的婚礼 · 序曲","work":"K.492","mood":3,"scene":2,"artist":"","type":"管弦乐","sec":239.973878,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e2/Mozart%2C_The_Marriage_of_Figaro_%28overture%29.ogg/Mozart%2C_The_Marriage_of_Figaro_%28overture%29.ogg.mp3","pid":22278729},
 {"composer":"肖邦","title":"降B小调夜曲","work":"Op.9 №1","mood":4,"scene":8,"artist":"Vadim Chaimovich","type":"钢琴","sec":396.682449,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/b/bf/Chopin%2C_Nocturne_No._1_in_B_Flat_Minor%2C_Op._9.ogg/Chopin%2C_Nocturne_No._1_in_B_Flat_Minor%2C_Op._9.ogg.mp3","pid":25378663},
 {"composer":"巴赫","title":"降E大调前奏曲","work":"BWV 852","mood":5,"scene":0,"artist":"Kimiko Ishizaka","type":"钢琴","sec":213.694694,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/a/aa/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_13_Prelude_No._7_in_E-flat_major%2C_BWV_852.ogg/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_13_Prelude_No._7_in_E-flat_major%2C_BWV_852.ogg.mp3","pid":39464921},
 {"composer":"肖邦","title":"A小调圆舞曲","work":"Op.34 №2","mood":4,"scene":5,"artist":"","type":"钢琴","sec":303.090354,"url":"https://upload.wikimedia.org/wikipedia/commons/9/95/WaltzOp.34No.2InAMinor.mp3","pid":67535634},
 {"composer":"勃拉姆斯","title":"第一交响曲 · 持续的行板","work":"Op.68 Ⅱ","mood":0,"scene":1,"artist":"Musopen Symphony Orchestra","type":"管弦乐","sec":517.289796,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Brahms%2C_Symphony_No._1_in_C_Minor%2C_Op._68_-_II._Andante_sostenuto.ogg/Brahms%2C_Symphony_No._1_in_C_Minor%2C_Op._68_-_II._Andante_sostenuto.ogg.mp3","pid":22225651},
 {"composer":"肖邦","title":"降D大调圆舞曲","work":"Op.70 №3","mood":1,"scene":7,"artist":"","type":"钢琴","sec":170.719188,"url":"https://upload.wikimedia.org/wikipedia/commons/d/d0/Waltz_Op._70_no._3_in_D_flat_major.mp3","pid":67535628},
 {"composer":"门德尔松","title":"意大利交响曲 · 流动的行板","work":"Op.90 Ⅱ","mood":0,"scene":4,"artist":"Musopen Symphony Orchestra","type":"管弦乐","sec":347.94,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9f/Mendelssohn%2C_Symphony_No._4_in_A_Major%2C_Op._90_%27Italian%27_-_II._Andante_con_moto.ogg/Mendelssohn%2C_Symphony_No._4_in_A_Major%2C_Op._90_%27Italian%27_-_II._Andante_con_moto.ogg.mp3","pid":22274909},
 {"composer":"巴赫","title":"G大调赋格","work":"BWV 860","mood":2,"scene":6,"artist":"Kimiko Ishizaka","type":"钢琴","sec":156.303673,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d0/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_30_Fugue_No._15_in_G_major%2C_BWV_860.ogg/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_30_Fugue_No._15_in_G_major%2C_BWV_860.ogg.mp3","pid":39464939},
 {"composer":"肖邦","title":"F大调夜曲","work":"Op.15 №1","mood":1,"scene":1,"artist":"","type":"钢琴","sec":305.500023,"url":"https://upload.wikimedia.org/wikipedia/commons/1/13/Nocturne_Op._15_no._1_In_F_major.mp3","pid":67535727},
 {"composer":"格里格","title":"奥塞之死","work":"Op.46 Ⅱ","mood":4,"scene":8,"artist":"Musopen Symphony Orchestra","type":"管弦乐","sec":273.753107,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/2/26/Peer_Gynt_Suite_No._1%2C_Op._46_-_II._Aase%27s_Death.ogg/Peer_Gynt_Suite_No._1%2C_Op._46_-_II._Aase%27s_Death.ogg.mp3","pid":22203836},
 {"composer":"肖邦","title":"大提琴奏鸣曲 · 广板","work":"Op.65 Ⅲ","mood":0,"scene":5,"artist":"","type":"钢琴与大提琴","sec":218.873492,"url":"https://upload.wikimedia.org/wikipedia/commons/6/6f/Sonata_for_Piano_and_Cello_in_G_Minor%2C_Op._65_-_III._Largo.mp3","pid":67535706},
 {"composer":"肖邦","title":"降E大调华丽大圆舞曲","work":"Op.18","mood":3,"scene":7,"artist":"","type":"钢琴","sec":319.405208,"url":"https://upload.wikimedia.org/wikipedia/commons/7/77/Grande_Valse_Brilliante_Op.18_In_E_flat_major.mp3","pid":67535656},
 {"composer":"莫扎特","title":"魔笛 · 序曲","work":"K.620","mood":3,"scene":2,"artist":"","type":"管弦乐","sec":399.399184,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/0/08/Mozart_-_Magic_Flute_Overture.ogg/Mozart_-_Magic_Flute_Overture.ogg.mp3","pid":22279237},
 {"composer":"巴赫","title":"升C小调前奏曲","work":"BWV 849","mood":4,"scene":6,"artist":"Kimiko Ishizaka","type":"钢琴","sec":178.324898,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f9/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_07_Prelude_No._4_in_C-sharp_minor%2C_BWV_849.ogg/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_07_Prelude_No._4_in_C-sharp_minor%2C_BWV_849.ogg.mp3","pid":39464913},
 {"composer":"肖邦","title":"升F大调前奏曲","work":"Op.28 №13","mood":5,"scene":4,"artist":"","type":"钢琴","sec":166.784,"url":"https://upload.wikimedia.org/wikipedia/commons/b/b5/Prelude_Op._28_no._13.mp3","pid":67535670},
 {"composer":"勃拉姆斯","title":"第一交响曲 · 优雅的小快板","work":"Op.68 Ⅲ","mood":2,"scene":0,"artist":"Musopen Symphony Orchestra","type":"管弦乐","sec":295.04,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/9/99/Brahms%2C_Symphony_No._1_in_C_Minor%2C_Op._68_-_III._Un_poco_allegretto_e_grazioso.ogg/Brahms%2C_Symphony_No._1_in_C_Minor%2C_Op._68_-_III._Un_poco_allegretto_e_grazioso.ogg.mp3","pid":22225720},
 {"composer":"肖邦","title":"升C小调夜曲","work":"B.49","mood":4,"scene":1,"artist":"","type":"钢琴","sec":238.936984,"url":"https://upload.wikimedia.org/wikipedia/commons/c/cf/Nocturne_B._49_in_C_sharp_minor_%27Lento_con_gran_espressione%27_%281%29.mp3","pid":67535714},
 {"composer":"巴赫","title":"降E小调前奏曲","work":"BWV 853","mood":0,"scene":8,"artist":"Kimiko Ishizaka","type":"钢琴","sec":238.171429,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/3/35/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_15_Prelude_No._8_in_E-flat_minor%2C_BWV_853.ogg/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_15_Prelude_No._8_in_E-flat_minor%2C_BWV_853.ogg.mp3","pid":39464924},
 {"composer":"勃拉姆斯","title":"第二交响曲 · 优雅的小快板","work":"Op.73 Ⅲ","mood":2,"scene":3,"artist":"Musopen Symphony Orchestra","type":"管弦乐","sec":302.92898,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/8/83/Brahms%2C_Symphony_No._2_in_D_Major%2C_Op._73_-_III._Allegretto_Grazioso.ogg/Brahms%2C_Symphony_No._2_in_D_Major%2C_Op._73_-_III._Allegretto_Grazioso.ogg.mp3","pid":22226745},
 {"composer":"肖邦","title":"降A大调前奏曲","work":"Op.28 №17","mood":1,"scene":0,"artist":"","type":"钢琴","sec":179.701333,"url":"https://upload.wikimedia.org/wikipedia/commons/a/a6/Prelude_Op._28_no._17.mp3","pid":67535679},
 {"composer":"肖邦","title":"第一即兴曲","work":"Op.29","mood":2,"scene":7,"artist":"","type":"钢琴","sec":280.060354,"url":"https://upload.wikimedia.org/wikipedia/commons/9/9a/Impromptu_no._1_-_Op._29.mp3","pid":67535654},
 {"composer":"门德尔松","title":"意大利交响曲 · 中速乐章","work":"Op.90 Ⅲ","mood":1,"scene":5,"artist":"Musopen Symphony Orchestra","type":"管弦乐","sec":425.70449,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/3/3f/Mendelssohn%2C_Symphony_No._4_in_A_Major%2C_Op._90_%27Italian%27_-_III._Con_moto_moderato.ogg/Mendelssohn%2C_Symphony_No._4_in_A_Major%2C_Op._90_%27Italian%27_-_III._Con_moto_moderato.ogg.mp3","pid":22274966},
 {"composer":"巴赫","title":"F小调前奏曲","work":"BWV 857","mood":0,"scene":1,"artist":"Kimiko Ishizaka","type":"钢琴","sec":173.004671,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f3/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_23_Prelude_No._12_in_F_minor%2C_BWV_857.ogg/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_23_Prelude_No._12_in_F_minor%2C_BWV_857.ogg.mp3","pid":39464932},
 {"composer":"肖邦","title":"F小调夜曲","work":"Op.55 №1","mood":4,"scene":8,"artist":"","type":"钢琴","sec":316.625011,"url":"https://upload.wikimedia.org/wikipedia/commons/4/45/Nocturne_Op._55_no._1_in_F_minor.mp3","pid":67535735},
 {"composer":"勃拉姆斯","title":"第三交响曲 · 行板","work":"Op.90 Ⅱ","mood":5,"scene":4,"artist":"Musopen Symphony Orchestra","type":"管弦乐","sec":486.595918,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2a/Brahms%2C_Symphony_No._3_in_F_Major%2C_Op._90_-_II._Andante.ogg/Brahms%2C_Symphony_No._3_in_F_Major%2C_Op._90_-_II._Andante.ogg.mp3","pid":22218659},
 {"composer":"肖邦","title":"降A大调圆舞曲","work":"Op.64 №3","mood":2,"scene":3,"artist":"","type":"钢琴","sec":184.142698,"url":"https://upload.wikimedia.org/wikipedia/commons/f/f4/Waltz_no.8_-_Op.64_no.3_Ab-major.mp3","pid":67535740},
 {"composer":"巴赫","title":"升C大调赋格","work":"BWV 848","mood":3,"scene":6,"artist":"Kimiko Ishizaka","type":"钢琴","sec":155.102041,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b7/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_06_Fugue_No._3_in_C-sharp_major%2C_BWV_848.ogg/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_06_Fugue_No._3_in_C-sharp_major%2C_BWV_848.ogg.mp3","pid":39464912},
 {"composer":"肖邦","title":"降E大调夜曲","work":"Op.55 №2","mood":5,"scene":1,"artist":"","type":"钢琴","sec":309.943923,"url":"https://upload.wikimedia.org/wikipedia/commons/2/23/Nocturne_Op._55_no._2_in_E_flat_major.mp3","pid":67535736},
 {"composer":"勃拉姆斯","title":"第四交响曲 · 中庸的行板","work":"Op.98 Ⅱ","mood":0,"scene":5,"artist":"Musopen Symphony Orchestra","type":"管弦乐","sec":674.233469,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a1/Brahms%2C_Symphony_No._4_in_E_Minor%2C_Op._98_-_II._Andante_Moderato.ogg/Brahms%2C_Symphony_No._4_in_E_Minor%2C_Op._98_-_II._Andante_Moderato.ogg.mp3","pid":22221747},
 {"composer":"肖邦","title":"降A大调玛祖卡","work":"Op.17 №3","mood":1,"scene":7,"artist":"","type":"钢琴","sec":246.716961,"url":"https://upload.wikimedia.org/wikipedia/commons/8/8d/Mazurka_Op._17_no._3_in_A_flat_major.mp3","pid":67535677},
 {"composer":"贝多芬","title":"悲怆奏鸣曲 · 回旋曲","work":"Op.13 Ⅲ","mood":2,"scene":6,"artist":"","type":"钢琴","sec":275.239184,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/8/87/Beethoven%2C_Sonata_No._8_in_C_Minor_Pathetique%2C_Op._13_-_III._Rondo_-_Allegro.ogg/Beethoven%2C_Sonata_No._8_in_C_Minor_Pathetique%2C_Op._13_-_III._Rondo_-_Allegro.ogg.mp3","pid":22303694},
 {"composer":"巴赫","title":"升F小调赋格","work":"BWV 859","mood":4,"scene":0,"artist":"Kimiko Ishizaka","type":"钢琴","sec":196.322018,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0d/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_28_Fugue_No._14_in_F-sharp_minor%2C_BWV_859.ogg/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_28_Fugue_No._14_in_F-sharp_minor%2C_BWV_859.ogg.mp3","pid":39464938},
 {"composer":"门德尔松","title":"意大利交响曲 · 活泼的快板","work":"Op.90 Ⅰ","mood":3,"scene":2,"artist":"Musopen Symphony Orchestra","type":"管弦乐","sec":463.085714,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/6/67/Mendelssohn%2C_Symphony_No._4_in_A_Major%2C_Op._90_%27Italian%27_-_I._Allegro_vivace.ogg/Mendelssohn%2C_Symphony_No._4_in_A_Major%2C_Op._90_%27Italian%27_-_I._Allegro_vivace.ogg.mp3","pid":22274857},
 {"composer":"肖邦","title":"E大调夜曲","work":"Op.62 №2","mood":5,"scene":1,"artist":"","type":"钢琴","sec":339.532925,"url":"https://upload.wikimedia.org/wikipedia/commons/7/77/Nocturne_Op._62_no._2_in_E_major.mp3","pid":67535741},
 {"composer":"勃拉姆斯","title":"第二交响曲 · 柔板","work":"Op.73 Ⅱ","mood":0,"scene":8,"artist":"Musopen Symphony Orchestra","type":"管弦乐","sec":556.292018,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/7/77/Brahms%2C_Symphony_No._2_in_D_Major%2C_Op._73_-_II._Adagio_non_troppo.ogg/Brahms%2C_Symphony_No._2_in_D_Major%2C_Op._73_-_II._Adagio_non_troppo.ogg.mp3","pid":22226659},
 {"composer":"肖邦","title":"E小调圆舞曲","work":"B.56","mood":2,"scene":7,"artist":"","type":"钢琴","sec":175.777813,"url":"https://upload.wikimedia.org/wikipedia/commons/b/b5/WaltzB.56InEMinor.mp3","pid":67535630},
 {"composer":"巴赫","title":"升C小调赋格","work":"BWV 849","mood":0,"scene":6,"artist":"Kimiko Ishizaka","type":"钢琴","sec":160.770612,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/2/21/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_08_Fugue_No._4_in_C-sharp_minor%2C_BWV_849.ogg/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_08_Fugue_No._4_in_C-sharp_minor%2C_BWV_849.ogg.mp3","pid":39464914},
 {"composer":"肖邦","title":"E小调夜曲","work":"Op.72 №1","mood":4,"scene":5,"artist":"","type":"钢琴","sec":272.656236,"url":"https://upload.wikimedia.org/wikipedia/commons/0/0d/NocturneOp.72No.1InEMinor.mp3","pid":67535744},
 {"composer":"门德尔松","title":"意大利交响曲 · 萨尔塔雷洛","work":"Op.90 Ⅳ","mood":3,"scene":3,"artist":"Musopen Symphony Orchestra","type":"管弦乐","sec":367.570045,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1d/Mendelssohn%2C_Symphony_No._4_in_A_Major%2C_Op._90_%27Italian%27_-_IV._Saltarello_%28Presto%29.ogg/Mendelssohn%2C_Symphony_No._4_in_A_Major%2C_Op._90_%27Italian%27_-_IV._Saltarello_%28Presto%29.ogg.mp3","pid":22275037},
 {"composer":"肖邦","title":"第二即兴曲","work":"Op.36","mood":1,"scene":4,"artist":"","type":"钢琴","sec":367.605875,"url":"https://upload.wikimedia.org/wikipedia/commons/1/1e/Impromptu_no._2_-_Op._36.mp3","pid":67535661},
 {"composer":"巴赫","title":"B小调前奏曲","work":"BWV 869","mood":5,"scene":0,"artist":"Kimiko Ishizaka","type":"钢琴","sec":148.127347,"url":"https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2e/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_47_Prelude_No._24_in_B_minor%2C_BWV_869.ogg/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_47_Prelude_No._24_in_B_minor%2C_BWV_869.ogg.mp3","pid":39464958}
]
let saved=true
function read(k,f){try{return JSON.parse(localStorage.getItem('moo-'+k))??f}catch{return f}}
function save(k,v){try{localStorage.setItem('moo-'+k,JSON.stringify(v))}catch{saved=false}}
let song=read('classical-song',0),prefs=read('prefs',{soft:true,bed:false,speed:1,time:0,lower:false}),log=read('log',[]),dark=read('night',false)
if(prefs.time===1)prefs.time=0
let imported=null,activeMidi=false,originTime=0,rate=1,groupBus
const full=()=>prefs.solo!==1
let mode='',timer,end=0,ctx,bus,voices=new Set()
function audio(){
 if(!ctx){ctx=new AudioContext();bus=ctx.createGain();bus.connect(ctx.destination);volume()}
 if(ctx.state==='suspended')ctx.resume()
}
function volume(){
 const v=+vol.value
 if(local)player.volume=v/100*(end?Math.max(0,Math.min(1,(end-Date.now())/8000)):1)
 if(bus)bus.gain.setTargetAtTime(v/100*(end?Math.max(0,Math.min(1,(end-Date.now())/8000)):1),ctx.currentTime,.015)
}
const cowNames=['弹琴','听歌','跳过星星','月亮摇篮','收到','好耶','抱抱','没电了','我在听','晚安']
let reactionTimer,requestId=0
function currentCow(){
 if(mode==='pause')return 9
 return mode==='listen'?1:3
}
function showCow(id=currentCow(),duration=0){
 clearTimeout(reactionTimer)
 const serial=++requestId, img=new Image()
 img.onload=()=>{
  if(serial!==requestId)return
  const cow=$('cow')
  if(cow.src!==img.src)motion(cow,[{opacity:.55,scale:.94},{opacity:1,scale:1}],480)
  cow.src=img.src
  cow.alt='小牛 · '+cowNames[id]
  $('pet').ariaLabel=cow.alt+'，摸摸小牛'
  if(duration)reactionTimer=setTimeout(()=>showCow(),duration)
 }
 img.onerror=()=>{if(serial===requestId){img.onerror=null;img.src=id+'.png'}}
 img.src=id+'.webp'
}
let speechTimeout,petCount=0
const calm=matchMedia('(prefers-reduced-motion: reduce)')
function say(words,ms=2300){
 clearTimeout(speechTimeout)
 $('speech').textContent=words
 if(words&&ms)speechTimeout=setTimeout(()=>say(''),ms)
}
let beatAt=-5000
$('pet').onclick=()=>{
 if(mode!=='listen')togglePlay()
 showCow([6,2,5,4,8][petCount++%5],2600)
 ripple(.5,.5)
}
function stop(){
 request++
 player.onended=player.onerror=null
 player.pause()
 if(activeMidi&&mode==='listen'&&ctx)imported.offset=Math.max(0,(ctx.currentTime-originTime)*rate)

 if(groupBus){groupBus.disconnect();groupBus=null}
say('');clearTimeout(timer);end=0;for(const o of voices)o.stop();voices.clear();volume()}
function paint(){
 document.body.classList.toggle('paused',mode==='pause')
 document.body.classList.toggle('dark',dark);document.body.classList.toggle('playing',mode==='listen')
 $('play').ariaLabel=mode==='listen'?'暂停':mode==='pause'?'继续播放':'播放'
 hint.textContent=''
 $('theme').innerHTML=icon(dark?'sun':'moon')
 showCow()
 $('label').replaceChildren()
 const title=document.createElement('span')
 title.textContent=activeMidi?imported.name:tunes[song][0]
 $('credit').textContent=activeMidi?'本地 MIDI':credits[song]+' · '+library[song].type
 $('label').append(title)
 nowInfo()
 $('tip').textContent=mode==='listen'?'':mode==='pause'?'轻触或滑动声波，继续听':'轻触星空，开始听'
 $('surface').ariaLabel=$('tip').textContent||'滑动声波'
 updateScene();syncDock()
 redraw()
}
function night(){dark=!dark;save('night',dark);paint();if(dark&&!mode)showCow(9,2200)}
function home(){
 stop();mode='';paint()
}
function togglePlay(){if(!mode&&!activeMidi)selected(song);mode==='listen'?pause():listen(mode==='pause')}
const player=new Audio()
player.preload='none'
const local=location.protocol==='file:'
let source,analyser,meterData,request=0,loaded=-1,usingMirror=false
const moods=['平静','温暖','轻快','愉悦','思念','放松']
const tunes=library.map(t=>[t.title])
const order=library.map((_,i)=>i)
const credits=library.map(t=>t.composer+' · '+t.work)
function duration(i){
 const seconds=Math.floor(library[i].sec/prefs.speed)
 return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
}
function connectPlayer(){
 if(source||local)return
 player.crossOrigin='anonymous'
 source=ctx.createMediaElementSource(player)
 analyser=ctx.createAnalyser();analyser.fftSize=256
 meterData=new Uint8Array(analyser.frequencyBinCount)
 source.connect(analyser).connect(bus)
}
function signal(){
 if(!analyser||player.paused)return 0
 analyser.getByteFrequencyData(meterData)
 let sum=0
 for(let i=0;i<16;i++)sum+=meterData[i]
 return Math.min(1,sum/2100)
}
function listen(resume=false){
 stop()
 if(activeMidi||!local)audio()
 mode='listen'
 if(prefs.time)end=Date.now()+prefs.time*60000
 paint()
 if(activeMidi)return midiStart(resume)
 connectPlayer()
 if(loaded!==song||player.error){
  loaded=song
  usingMirror=false
  player.src='recordings/'+library[song].pid+'.mp3'
 }else if(!resume)player.currentTime=0
 player.playbackRate=prefs.speed
 player.preservesPitch=true
 const token=request
 function start(){
  const attempt=player.src
  volume()
  player.play().catch(e=>{
   if(attempt!==player.src||token!==request||mode!=='listen'||e.name==='AbortError')return
   if(!usingMirror&&e.name!=='NotAllowedError'){mirror();return}
   failed()
  })
 }
 function failed(){
  if(token!==request)return
  pause();$('tip').textContent='录音加载失败，轻触重试或切换曲目'
 }
 function mirror(){
  if(token!==request||usingMirror)return
  usingMirror=true
  const at=player.currentTime
  player.src=library[song].url
  if(at)player.currentTime=at
  player.playbackRate=prefs.speed
  start()
 }
 player.onerror=()=>{if(player.error&&token===request)usingMirror?failed():mirror()}
 player.onended=()=>{
  if(token!==request)return
  if(end&&Date.now()<end){player.currentTime=0;start();return}
  home();showCow(5,1800)
 }
 function monitor(){
  if(token!==request)return
  if(end&&Date.now()>=end){home();return}
  volume()
  const status=player.readyState<3?'正在加载录音…':end?'剩余 '+Math.ceil((end-Date.now())/60000)+' 分钟':''
  if(hint.textContent!==status)hint.textContent=status
  timer=setTimeout(monitor,300)
 }
 start();monitor()
}

function pause(){stop();mode='pause';paint()}

window.addEventListener('keydown',e=>{
 if(modal.open||e.ctrlKey||e.altKey||e.metaKey||e.repeat)return

 if(e.key==='Escape')mode==='listen'?pause():home()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(mode==='listen')pause();else home()}})



modal.onclick=e=>{if(!page&&e.target===modal&&!(e.clientX>=modal.getBoundingClientRect().left&&e.clientX<=modal.getBoundingClientRect().right&&e.clientY>=modal.getBoundingClientRect().top&&e.clientY<=modal.getBoundingClientRect().bottom))modal.close()}
let favorites=new Set(read('classical-favorites',read('favorites',[]).includes(6)?[0]:[]))
let picks=read('classical-picks',read('picks',[]).filter(i=>i===6).map(()=>0)),filterMood=-1,onlyHearts=false
function selected(i){
 picks=[i,...picks].slice(0,100)
 save('classical-picks',picks)
}

function suggestions(){
 const counts=new Map()
 for(const id of picks)if(library[id])counts.set(id,(counts.get(id)||0)+1)
 const repeated=[...counts].filter(([,n])=>n>=2)
 if(!repeated.length)return []
 const score=id=>repeated.reduce((sum,[source,n])=>{
  const a=library[id],b=library[source]
  const match=(a.mood===b.mood?8:0)+(a.type===b.type?3:0)+(a.composer===b.composer?3:0)+(a.scene===b.scene?1:0)+(a.title.slice(-2)===b.title.slice(-2)?2:0)
  return sum+match*Math.sqrt(n)
 },0)
 return order.filter(i=>!repeated.some(([id])=>id===i)&&i!==song)
  .sort((a,b)=>score(b)-score(a)).slice(0,3)
}
function heart(i){
 const on=favorites.has(i)
 return '<button class="heart" data-heart="'+i+'" aria-label="'+(on?'取消收藏':'收藏')+tunes[i][0]+'" aria-pressed="'+on+'"><svg viewBox="0 0 24 24" width="22" height="22" fill="'+(on?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8"><path d="M12 21 3.3 12.4C-2 5.7 6.2-.9 12 5.5 17.8-.9 26 5.7 20.7 12.4Z"/></svg></button>'
}
function nowInfo(){
 $('playingInfo').innerHTML=activeMidi?'':tag(song)+'<span>'+duration(song)+'</span>'+heart(song)
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-heart]')
 if(!button)return
 const id=Number(button.dataset.heart)
 if(favorites.has(id))favorites.delete(id)
 else favorites.add(id)
 save('classical-favorites',[...favorites])
 nowInfo()
 if($('trackRows')&&modal.open){
  const y=$('content').scrollTop
  listTracks()
  $('content').scrollTop=y
 }
 const next=(modal.open?modal:$('playingInfo')).querySelector('[data-heart="'+id+'"]')
 if(e.detail===0)next?.focus({preventScroll:true})
 motion(next,[{scale:.75},{scale:1.18,offset:.6},{scale:1}],320)
})
function tag(id){
 const m=library[id].mood
 return '<span class="tag tone'+m+'">'+moods[m]+'</span>'
}
function chooseSong(id){
 home();activeMidi=false;song=id;save('classical-song',song);selected(song)
 visit(0)
 listen()
}
function listTracks(){
 const query=$('searchTune').value.trim().toLowerCase()
 const ids=order.filter(i=>(!onlyHearts||favorites.has(i))&&(filterMood===-1||library[i].mood===filterMood)&&(tunes[i][0]+credits[i]+library[i].artist+library[i].type).toLowerCase().includes(query))
 const rec=onlyHearts||query||filterMood!==-1?[]:suggestions()
 const rows=ids=>ids.map(i=>'<div class="track"><button class="item" data-track="'+i+'" aria-current="'+(!activeMidi&&i===song)+'" onclick="chooseSong('+i+')"><span class="trackName">'+tunes[i][0]+'<small>'+credits[i]+'</small>'+'</span>'+tag(i)+'<time>'+duration(i)+'</time></button>'+heart(i)+'</div>').join('')
 $('trackRows').innerHTML=(rec.length?'<h3>为你推荐</h3><small>根据常听的作曲家、情绪与演奏形式</small>'+rows(rec)+'<h3>更多曲目</h3>':'')+rows(ids.filter(id=>!rec.includes(id)))+
 (ids.length?'':'<p>'+(onlyHearts&&!favorites.size?'轻点曲目旁的爱心，就能在这里找到它。':'没有匹配的曲目，试试其他筛选条件。')+'</p>')
 $('allTracks').textContent='全部 '+library.length
 $('myLikes').textContent='收藏 '+favorites.size
 $('myLikes').setAttribute('aria-pressed',String(onlyHearts))
 $('allTracks').setAttribute('aria-pressed',String(!onlyHearts))
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.filter===filterMood)))
}
function songs(){
 filterMood=-1;onlyHearts=false
 show('我的曲单','<div class="catalog"><div class="tabs"><button id="allTracks" onclick="onlyHearts=false;listTracks()"></button><button id="myLikes" onclick="onlyHearts=true;listTracks()"></button><button onclick="document.getElementById(&quot;localMid&quot;).click()">导入 MIDI</button></div><input type="file" hidden id="localMid" accept=".mid,.midi" onchange="loadMidi(this.files[0])"><button id="mine" class="pill" onclick="midiPanel()"></button><small id="midError" role="status"></small><input type="search" id="searchTune" aria-label="搜索曲名或作曲家" placeholder="搜索曲名或作曲家" oninput="listTracks()"><div class="filters">'+['不限',...moods].map((m,i)=>'<button data-filter="'+(i-1)+'" onclick="filterMood='+(i-1)+';listTracks()"><span class="tag tone'+(i-1)+'">'+m+'</span></button>').join('')+'</div></div><button class="sourceButton" onclick="recordingInfo()">录音来源与演奏信息 ↗</button><div id="trackRows"></div><small>点曲名立即播放。收藏与最近 100 次选曲仅保存在本机，重复选择后会推荐相近的旋律。导入的 MIDI 仅本次可用。</small>')
 $('mine').style.display=imported?'':'none';if(imported)$('mine').textContent=imported.name
 listTracks()
}

function recordingInfo(){
 show('录音来源','<p>以下 50 首均为 CC0 公版录音，来自 Musopen 和 Open Well-Tempered Clavier。点曲名可查看原文件与授权信息。</p><button class="pill blue" onclick="songs()">返回曲单</button>'+library.map(t=>'<p><a target="_blank" rel="noopener" href="https://commons.wikimedia.org/?curid='+t.pid+'">'+t.title+' ↗</a><br>'+t.composer+' · '+t.work+'<br>'+(t.artist||'Musopen 曲库')+' · '+t.type+'</p>').join(''))
}
function select(label,k,items,value){
 return '<label>'+label+'<select id="'+k+'">'+items.map(([v,s])=>'<option value="'+v+'" '+(v==value?'selected':'')+'>'+s+'</option>').join('')+'</select></label>'
}
function settings(){
 show('听感调节','<label>音量<input type="range" id="gain" min="0" max="100" value="'+vol.value+'" oninput="this.nextElementSibling.value=this.value+&quot;%&quot;"><output>'+vol.value+'%</output></label>'+(activeMidi?select('音色','soft',[[1,'柔一点'],[0,'清脆']],+prefs.soft)+select('播放声部','solo',[[0,'全部声部'],[1,'只听主旋律']],prefs.solo||0)+trackControls()+select('音调','lower',[[0,'原调'],[1,'低八度']],+prefs.lower):'')
+select('速度','speed',[[.75,'慢一点'],[1,'原速'],[1.2,'快一点']],prefs.speed)+select('陪听定时','time',[[0,'播放一遍'],[5,'5 分钟'],[15,'15 分钟'],[30,'30 分钟']],prefs.time)+'<small>定时播放会整首循环，应用设置或继续播放时重新计时，最后 8 秒渐弱。切到后台将停声。</small><button class="pill blue" onclick="applyPrefs()">应用设置</button>')
 if(activeMidi)trackNames()
}
function applyPrefs(){
 vol.value=+$('gain').value;volume()
 if(activeMidi)readTracks()
 for(const k of ['solo','soft','lower','speed','time'])if($(k))prefs[k]=+$(k).value
 save('prefs',prefs);modal.close();nowInfo()
 if(mode==='listen')listen(true)
 appear($('tune'),4)
}
const fields=[['听到的声音','说不清','蝉鸣声','嗡嗡声','嘶嘶声','其他'],['声音高低','说不清','偏低','中等','偏高'],['近一周的影响','说不清','没有影响','有些困扰','比较困扰','非常困扰']]
function record(){
 show('此刻，耳鸣有多困扰你？','<div class="moods">'+['轻微','有些困扰','很困扰'].map((v,i)=>'<button class="mood" aria-pressed="false" onclick="pickMood(this)"><img src="'+[5,8,6][i]+'.webp" alt=""><span>'+v+'</span></button>').join('')+'</div><textarea id="memo" rows="2" maxlength="280" placeholder="写一句此刻的感受（选填）" aria-label="此刻的感受"></textarea><div class="row"><button class="pill blue" id="saveMood" disabled onclick="addLog(this.value)">保存记录</button><button class="pill" onclick="details()">详细记录</button></div><small>仅保存在当前浏览器中。</small>')
 stickerPicker()
}
function pickMood(b){
 for(const el of document.querySelectorAll('.mood'))el.setAttribute('aria-pressed',String(el===b))
 if($('saveMood').disabled)appear($('saveMood'),4)
 $('saveMood').disabled=false
 $('saveMood').value='此刻耳鸣 · '+b.textContent
}
function details(){
 const decal=document.querySelector('#decals [aria-pressed=true]')
 const draft=$('memo')?.value||'',level=$('saveMood')?.value||''
 show('记录耳鸣感受',fields.map(([q,...opts],i)=>select(q,'q'+i,opts.map(x=>[x,x]),'')).join('')+'<textarea id="memo" rows="2" maxlength="280" placeholder="写一句此刻的感受（选填）" aria-label="此刻的感受"></textarea><small>按感受填写就好。这是个人记录，不用于诊断。只保存在这台设备的当前浏览器中。</small><div class="row"><button class="pill blue" onclick="addLog(fields.map((_,i)=>$(\'q\'+i).value).join(\' · \'))">保存记录</button><button class="pill" onclick="modal.close()">跳过</button></div>')
 stickerPicker(decal?+decal.dataset.decal:-1)
 $('memo').value=draft;$('memo').dataset.level=level
}
function feedback(){
 if(mode==='listen')pause()
 vol.value=Math.min(+vol.value,12);volume()
 show('先歇一会儿','<img src="6.webp" alt="抱抱"><p>琴声已停。愿意记下刚才的感受吗？</p><div class="row">'+['太响','太尖','太重复','今天不想听'].map(v=>`<button class="pill" onclick="addLog('《'+(activeMidi?imported.name:tunes[song][0])+'》 · ${v}')">${v}</button>`).join('')+'</div>')
}
const decals=['暖阳','云朵','月牙','小花','星星','爱心']
function sticker(n){
 const paths=[
  '<g stroke="#f2a737" stroke-width="4" stroke-linecap="round">'+Array.from({length:10},(_,i)=>'<path transform="rotate('+i*36+' 24 24)" d="M24 3v4"/>').join('')+'</g><circle cx="24" cy="24" r="14" fill="#ffcf58"/>',
  '<path d="M11 37a10 10 0 0 1-1-20Q13 5 25 8q8 1 10 11a9 9 0 0 1 1 18Z" fill="#92d6f1"/>',
  '<path d="M30 3A21 21 0 1 0 45 28Q22 30 30 3Z" fill="#ffc972"/><path d="m37 5 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#ad96e9"/>',
  Array.from({length:6},(_,i)=>'<ellipse transform="rotate('+i*60+' 24 24)" cx="24" cy="12" rx="9" ry="11" fill="#ff9db5"/>').join('')+'<circle cx="24" cy="24" r="11" fill="#fff0a0"/>',
  '<path d="M21 5q3-6 6 0l5 10 11 2q6 1 1 6l-8 8 2 11q1 5-5 2l-9-5-10 5q-5 2-4-3l2-11-9-8q-4-4 2-5l11-2Z" fill="#b6a6fa"/>',
  '<path d="M24 43C-18 17 11-5 24 12 37-5 66 17 24 43" fill="#ff9183"/>'
 ]
 return '<svg class="sticker" viewBox="0 0 48 48" aria-hidden="true">'+paths[n]+'<g transform="translate('+(n===2?'-6 3':'0 0')+')" fill="#442f4a"><circle cx="19" cy="23" r="1.8"/><circle cx="29" cy="23" r="1.8"/><path d="M21 27q3 4 6 0" stroke="#442f4a" fill="none" stroke-width="1.8" stroke-linecap="round"/></g></svg>'
}
function stickerPicker(chosen=-1){
 const wrap=document.createElement('div');wrap.id='decals'
 wrap.innerHTML=decals.map((s,i)=>'<button aria-label="'+s+'贴纸" aria-pressed="'+(i===chosen)+'" data-decal="'+i+'">'+sticker(i)+'</button>').join('')
 wrap.addEventListener('click',e=>{
  const btn=e.target.closest('button')
  if(!btn)return
  for(const el of wrap.children)el.setAttribute('aria-pressed',String(el===btn))
  motion(btn.firstChild,[{scale:.65,rotate:'-15deg'},{scale:1.14,offset:.65},{scale:1,rotate:'0deg'}],360)
 })
 $('memo').before(wrap)
}
const pad2=n=>String(n).padStart(2,'0')
const dayKey=d=>[d.getFullYear(),pad2(d.getMonth()+1),pad2(d.getDate())].join('-')
function defaultDecal(s){
 if(/非常困扰|很困扰|太尖|太响/.test(s))return 5
 if(/有些困扰|比较困扰/.test(s))return 1
 if(/轻微|没有影响/.test(s))return 0
 return 4
}
function entryData(entry){
 if(typeof entry!=='string')return entry
 const [stamp,...parts]=entry.split(' | '),content=parts.join(' | ')||stamp
 const found=stamp.match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/)
 const time=stamp.match(/(?:上午|下午)?\s*\d{1,2}:\d{2}(?::\d{2})?/)
 return {day:found?found[1]+'-'+pad2(found[2])+'-'+pad2(found[3]):'',time:time?.[0]||stamp,content,decal:defaultDecal(content)}
}
function addLog(v){
 const now=new Date(),memo=$('memo')
 const parts=v.split(' · ')
 const details=parts.length===3&&fields.every((f,i)=>f.includes(parts[i]))?parts.map((part,i)=>fields[i][0]+'　'+part).join('\n'):v
 const content=[memo?.dataset.level,details].filter(Boolean).join('\n')
 const chosen=document.querySelector('#decals [aria-pressed=true]')
 log.unshift({day:dayKey(now),time:now.toTimeString().slice(0,8),content,decal:chosen?+chosen.dataset.decal:defaultDecal(content),memo:memo?.value.trim()||''})
 save('log',log)
 records()
 appear(document.querySelector('.day.selected .sticker'),-15)
}
let focusDate,monthDate,byDate
function records(){
 log=read('log',[])
 focusDate=dayKey(new Date())
 monthDate=new Date(focusDate+'T12:00:00')
 monthDate.setDate(1)
 byDate=new Map()
 for(const item of log.map(entryData)){
  if(!byDate.has(item.day))byDate.set(item.day,[])
  byDate.get(item.day).push(item)
 }
 show('耳鸣日记','<div id="calendar"><div class="calHead"><button aria-label="上个月" onclick="changeMonth(-1)">‹</button><strong id="monthTitle"></strong><button aria-label="下个月" onclick="changeMonth(1)">›</button><button class="today" onclick="records()">今天</button></div><div class="week">'+[...'一二三四五六日'].map(s=>'<span>'+s+'</span>').join('')+'</div><div id="days"></div><div id="logs" aria-live="polite"></div><div class="row"><button class="pill blue" onclick="record()">记下此刻</button>'+(byDate.has('')?'<button class="pill" onclick="openDay(\'\')">未标日期</button>':'')+'</div><small>'+(saved?'贴纸与记录只保存在当前浏览器。':'当前浏览器无法保存，仅本次有效。')+'</small>'+(log.length?'<button class="erase" onclick="confirmErase()">清空记录</button>':'')+'</div>')
 drawMonth()
}
function confirmErase(){
 show('清空耳鸣日记？','<p>将永久删除本机的 '+log.length+' 条记录和贴纸。</p><div class="row"><button class="pill blue" onclick="records()">保留记录</button><button class="pill" onclick="log=[];save(\'log\',log);records()">确认清空</button></div>')
}
function changeMonth(delta){
 monthDate.setMonth(monthDate.getMonth()+delta)
 const prefix=dayKey(monthDate).slice(0,7)
 focusDate=[...byDate.keys()].filter(s=>s.startsWith(prefix)).sort().pop()||dayKey(monthDate)
 drawMonth()
 motion($('days'),[{opacity:.4,translate:(delta*20)+'px 0'},{opacity:1,translate:'0 0'}],280)
}
function drawMonth(){
 const year=monthDate.getFullYear(),month=monthDate.getMonth()
 $('monthTitle').textContent=year+' 年 '+(month+1)+' 月'
 const gaps=(monthDate.getDay()+6)%7,last=new Date(year,month+1,0).getDate()
 let grid='<span></span>'.repeat(gaps)
 for(let d=1;d<=last;d++){
  const key=dayKey(new Date(year,month,d)),items=byDate.get(key)||[]
  grid+='<button class="day" data-day="'+key+'" aria-label="'+key+'，'+items.length+' 条记录" '+(key===dayKey(new Date())?'aria-current="date"':'')+'><span>'+d+'</span>'+(items.length?sticker(items[0].decal):'')+(items.length>1?'<sup>'+items.length+'</sup>':'')+'</button>'
 }
 $('days').innerHTML=grid
 $('days').onclick=e=>{
  const btn=e.target.closest('button')
  if(btn){openDay(btn.dataset.day);logs.scrollIntoView({block:'nearest',behavior:calm.matches?'instant':'smooth'})}
 }
 openDay(focusDate)
}
function openDay(key,index=0){
 focusDate=key
 for(const b of $('days').querySelectorAll('button')){
  b.classList.toggle('selected',b.dataset.day===key)
  b.setAttribute('aria-pressed',String(b.dataset.day===key))
 }
 const entries=byDate.get(key)||[],entry=entries[index]
 const date=key?key.replace('-',' 年 ').replace('-',' 月 ')+' 日':'未标日期'
 const box=$('logs')
 box.innerHTML='<div class="journalHead"><strong>'+date+'</strong><span>'+entries.length+' 条记录</span></div>'
 if(!entry){box.insertAdjacentHTML('beforeend','<p>这一天还没有贴纸。</p>');return}
 if(entries.length>1){
  const tabs=document.createElement('div');tabs.className='entries'
  entries.forEach((item,i)=>{
   const b=document.createElement('button')
   b.innerHTML=sticker(item.decal)
   b.append(item.time.slice(0,5));b.setAttribute('aria-pressed',String(index===i))
   b.onclick=()=>openDay(key,i)
   tabs.append(b)
  })
  box.append(tabs)
  tabs.scrollLeft=Math.max(0,tabs.children[index].offsetLeft-25)
 }
 const card=document.createElement('article');card.className='saved'
 card.innerHTML=sticker(entry.decal)+'<div><time></time><strong></strong><div class="noteText"></div></div>'
 card.querySelector('time').textContent=entry.time
 card.querySelector('strong').textContent=entry.content
 card.querySelector('.noteText').textContent=entry.memo||''
 box.append(card);appear(card,6)
}

const advice='<small>若耳鸣同时伴随突然听力下降，请立即去耳鼻喉科或急诊，争取在 24 小时内接受评估。<a href="https://www.nice.org.uk/guidance/ng155/chapter/Recommendations#referral" target="_blank" rel="noopener">NICE 指南 1.2.3</a></small>'
function guide(){
 show('怎么听？','<p>轻触星空、小牛或播放按钮，或在声波上滑动，旋律就会自动播放。松开手也能继续听。</p><p>播放时滑动声波会点亮星星。点圆形按钮可暂停或继续。</p><p>左右滑动或滚动鼠标滚轮可切换页面。曲单内上下滚动找歌，日历上左右滑动换月。点「听一听」返回播放页，点暂停或按 Esc 停声。切到后台会停止播放。曲目、调音偏好和可选记录保存在本机。</p><p>本网站提供音乐陪伴，不能诊断或治疗耳鸣。</p>'+advice)
}
function chat(){
 show('和小牛聊聊','<img id="face" src="https://annbutterfly.github.io/cow-piano-v2/8.webp" alt="小牛"><p id="response" aria-live="polite">我能听懂一些简单指令，比如「轻一点」「暂停」或「换首歌」。</p><form class="row" id="ask"><input type="text" id="msg" aria-label="告诉小牛" placeholder="说给小牛听…" required maxlength="150"><button class="pill blue">发送</button></form><small>本机关键词回复，不保存聊天内容。</small>'+advice)
 $('ask').onsubmit=e=>{
 e.preventDefault();let t=$('msg').value.replace(/\s/g,''),reply
 $('msg').value=''
 if(/听不|听不到|听力|聋|耳朵|听着闷|听得不|听.*模糊|突然.*(声音|没声)|听清|听见不了/.test(t)){
 home();reply='琴声已停。如果突然听不清周围的声音，请立即去耳鼻喉科或急诊。如果只是网页没有声音，可以检查播放设置。'
 }else if(/停|不舒服|难受|太响|太尖|别弹/.test(t)){
 home();vol.value=Math.min(+vol.value,12);volume();reply='停下来了。先安静一会儿吧。'
 }else if(/轻|调低|小声|小点|小一/.test(t)){
 vol.value=Math.max(0,+vol.value-6);volume();reply='网页音量已调到 '+vol.value+'%。'
 }else if(/换|选曲/.test(t)){songs();return}
 else if(/网页|设备|没声/.test(t)){home();reply='已停声。可以检查网页是否静音，或确认设备的音频输出。'}
 else{home();reply='我还没听懂，先把琴声停下来了。'}
 $('response').textContent=reply;appear($('response'));appear($('face'),5)
 }
}

function trackControls(){
 return select('主旋律轨','leadTrack',imported.tracks.map((t,i)=>[i,'轨道 '+(i+1)]),imported.lead)+'<label>其他声部<input id="mix" type="range" value="'+imported.mix+'" min="0" max="100"></label>'
}
function trackNames(){
 if(!$('leadTrack'))return
 imported.tracks.forEach((t,i)=>$('leadTrack').options[i].text=(i+1)+' · '+(t.name||t.instrument.name))
}
function readTracks(){imported.lead=+$('leadTrack').value;imported.mix=+$('mix').value}
function midiPanel(){
 show('导入的音乐', '<p id="trackTitle"></p>'+trackControls()+'<small>同一轨里的音符会一起播放。可在听感调节中只听主旋律。</small><button class="pill blue" onclick="readTracks();home();activeMidi=true;modal.close();listen()">播放</button>')
 $('trackTitle').textContent=imported.name;trackNames()
}
async function loadMidi(file){
 if(!file)return
 try{
  if(file.size>2000000)throw Error()
  const data=await file.arrayBuffer(), h=new DataView(data)
  if(h.getUint32(0)!==0x4d546864||h.getUint16(8)>1||!h.getUint16(12)||h.getUint16(12)>32767)throw Error()
  const tracks=new Midi(data).tracks.filter(t=>t.notes.length)
  const notes=tracks.flatMap((t,i)=>t.notes.map(n=>({i,n,t:n.time,d:n.duration}))).sort((a,b)=>a.t-b.t)
  if(!notes.length||notes.length>80000||notes.some(x=>!Number.isFinite(x.t+x.d)||x.d<0||x.t<0||x.t+x.d>14400))throw Error()
  if(!$('midError')||!modal.open)return
  home();activeMidi=false
  imported={tracks,notes,name:file.name.replace(/\.midi?$/i,''),mix:70,offset:0,lead:Math.max(0,tracks.findIndex(t=>!t.instrument.percussion)),duration:notes.reduce((v,x)=>Math.max(v,x.t+x.d),0)}
  midiPanel()
 }catch{if($('midError'))$('midError').textContent='请选用 2 MB 以内、含音符的标准 MIDI 文件（格式 0 或 1）。'}
}
function midiStart(resume){
 const m=imported
 if(!resume)m.offset=0
 rate=prefs.speed
 originTime=ctx.currentTime+.045-m.offset/rate
 groupBus=ctx.createDynamicsCompressor();groupBus.connect(bus)
 let cursor=0
 function schedule(){
  if(end&&Date.now()>=end){home();return}
  volume()
  const now=ctx.currentTime,elapsed=(now-originTime)*rate
  while(cursor<m.notes.length&&m.notes[cursor].t<elapsed+.11*rate){
   const x=m.notes[cursor++],lead=x.i===m.lead
   if((!lead&&(!full()||!m.mix))||x.t+x.d<=Math.max(m.offset,elapsed))continue
   const when=Math.max(now,originTime+Math.max(x.t,m.offset)/rate)
   const length=Math.max(.025,originTime+(x.t+x.d)/rate-when)
   const tr=m.tracks[x.i],pitch=x.n.midi-(prefs.lower?12:0)
   const gain=x.n.velocity*(lead?1:m.mix/100)*.19
   const drum=tr.instrument.percussion
   if(voices.size<240&&gain>0){
    const osc=ctx.createOscillator(),g=ctx.createGain()
    osc.type=tr.instrument.number>=24&&tr.instrument.number<80?'triangle':'sine'
    osc.frequency.value=440*2**((pitch-69)/12)
    const duration=drum?Math.min(.09,length):length
    g.gain.setValueAtTime(0,when)
    g.gain.linearRampToValueAtTime(gain,when+Math.min(duration*.4,prefs.soft?.024:.006))
    g.gain.exponentialRampToValueAtTime(Math.max(.00001,gain*(drum?.01:.45)),when+duration)
    g.gain.exponentialRampToValueAtTime(.00001,when+duration+.07)
    osc.connect(g).connect(groupBus);osc.start(when);osc.stop(when+duration+.08)
    voices.add(osc);osc.onended=()=>voices.delete(osc)
   }
   if(lead)beatAt=performance.now()+(when-now)*1000
  }
  if(elapsed>=m.duration+.09*rate){
   if(end){stopLoop();return}
   home();showCow(5,1400);return
  }
  timer=setTimeout(schedule,35)
 }
 function stopLoop(){groupBus.disconnect();midiStart(false)}
 schedule()
}

/* The gesture only steers the picture. Playback owns the audio clock. */
const surface=$('surface'), canvas=surface.querySelector('canvas'), pen=canvas.getContext('2d')
let phase=0,previousTime=0,energy=0
let w=0,h=0,frame=0,finger=null,focusX=.5,focusY=.5,lastTouch=-5000
const rings=[],tau=Math.PI*2
function redraw(){
 if(!frame&&!document.hidden)frame=requestAnimationFrame(draw)
}
function resize(){
 w=canvas.clientWidth;h=canvas.clientHeight
 const scale=Math.min(devicePixelRatio,2)
 canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale)
 pen.setTransform(scale,0,0,scale,0,0)
 redraw()
}
function ripple(x,y){
 focusX=x;focusY=y;lastTouch=performance.now()
 if(!calm.matches){
  rings.push({x,y,time:lastTouch})
  if(rings.length>14)rings.shift()
 }
 redraw()
}
function point(e,first){
 const box=canvas.getBoundingClientRect(),clamp=n=>Math.min(1,Math.max(0,n))
 const x=clamp((e.clientX-box.left)/box.width),y=clamp((e.clientY-box.top)/box.height)
 if(first||performance.now()-lastTouch>65)ripple(x,y)
 else{focusX=x;focusY=y;redraw()}
}
surface.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 finger=e.pointerId
 surface.setPointerCapture(finger)
 point(e,true)
 if(mode!=='listen')togglePlay()
}
surface.onpointermove=e=>{if(e.pointerId===finger)point(e,false)}
surface.onlostpointercapture=()=>{finger=null;lastTouch=performance.now();redraw()}
surface.onclick=e=>{
 if(e.detail===0){if(mode!=='listen')togglePlay();ripple(.5,.5)}
}
function drawStar(x,y,r,color){
 pen.fillStyle=color;pen.beginPath()
 for(let i=0;i<8;i++){
  const a=i*tau/8,d=i%2?r*.34:r
  pen.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d*1.2)
 }
 pen.fill()
}
function draw(now){
 frame=0
 if(sceneIndex<0||page)return
 const live=mode==='listen'&&!calm.matches
 const dt=Math.min(.05,(now-previousTime)/1000)
 previousTime=now
 energy=calm.matches?(mode==='listen'?1:0):energy+((live?1:0)-energy)*(1-Math.exp(-dt*4))
 if(!calm.matches)phase+=dt*energy
 const t=calm.matches?0:phase*(activeMidi?1:[.8,.92,1.12,1.2,.76,.85][library[song].mood])
 const pull=finger!==null?1:calm.matches?0:Math.exp(-Math.max(0,now-lastTouch)/850)
 const center=.5+(focusX-.5)*pull,mid=h*.5
 const pulse=readPerformance(dt,live)
 pen.clearRect(0,0,w,h)
 if(!page){
  renderScene(t,pulse)
  $('orbit').style.scale=String(.96+.045*level+.04*accent+.06*phrase)
  $('pet').style.translate='0 '+(-6*bottomBand-3*accent)+'px'
 }
 const colors=['#'+paintings[sceneIndex][3],'#'+paintings[sceneIndex][4],'#ffe27c']
 for(let i=0;i<32;i++){
  const x=(i*.61803+.03)%1,y=.1+.78*((i*17%31)/31)
  pen.globalAlpha=.48+.22*Math.sin(i+t*1.6)
  drawStar(w*x,h*y,i%4?1.9:4,colors[i%3])
 }
 for(let j=0;j<5;j++){
  pen.beginPath()
  for(let x=0;x<=w;x+=2){
   const u=x/w,d=(u-center)*Math.min(1.75,w/490)
   const env=Math.exp(-12*d*d)*Math.min(1,Math.sin(u*Math.PI)*5)
   const amp=h*(.19+energy*(.07+.055*Math.sin(t*1.7)+pulse*.075)+pull*.06)
   const lift=(focusY-.5)*h*.23*pull
   const wave=amp*Math.sin(d*(22+sceneIndex%5*5)-t*(1.8+sceneIndex*.21)+j*.48)
   const y=mid+env*(wave+lift)+(j-2)*2
   pen.lineTo(x,y)
  }
  pen.globalAlpha=j===2?.95:.35
  pen.lineWidth=j===2?2.4:1.35
  pen.strokeStyle=colors[j<3?0:1];pen.stroke()
 }
 while(rings.length&&now-rings[0].time>1800)rings.shift()
 if(!calm.matches)for(const r of rings){
  const age=Math.max(0,(now-r.time)/1800),radius=h*.75*(1-(1-age)**3)
  pen.globalAlpha=(1-age)**2*.8
  pen.beginPath();pen.arc(r.x*w,r.y*h,radius,0,tau);pen.strokeStyle=colors[0];pen.stroke()
  for(let i=0;i<7;i++){
   const a=i*tau/7+age+r.x*7
   drawStar(r.x*w+Math.cos(a)*radius,r.y*h+Math.sin(a)*radius,6,colors[i%3])
  }
 }
 pen.globalAlpha=1
 drawStar(center*w,mid+(focusY-.5)*pull*h*.23,10+3*pulse,colors[2])
 if(live||(!calm.matches&&(energy>.002||rings.length||pull>.005)))redraw()
}
new ResizeObserver(resize).observe(canvas)
calm.addEventListener('change',redraw)
document.addEventListener('visibilitychange',redraw)


let touchStart=null,lastRelease=-Infinity
$('play').onpointerdown=e=>{
 if(e.pointerType==='touch'&&e.isPrimary)touchStart=e
}
$('play').onpointercancel=()=>{touchStart=null}
$('play').onpointerup=e=>{
 if(e.pointerId!==touchStart?.pointerId)return
 const travel=Math.hypot(e.clientX-touchStart.clientX,e.clientY-touchStart.clientY)
 touchStart=null
 lastRelease=performance.now()
 if(travel<15)togglePlay()
}
$('play').onclick=e=>{
 if(!e.detail||performance.now()-lastRelease>600)togglePlay()
}
surface.onpointerup=()=>{
 if(mode==='listen'&&ctx?.state==='suspended')ctx.resume()
}

// Motion is visual only. All audio starts and stops in the playback handlers.
const compact=matchMedia('(max-width:800px), (pointer:coarse) and (max-height:520px)')
const moving=()=>!calm.matches
function motion(el,frames,duration=420,delay=0){
 if(!el||!moving())return
 return el.animate(frames,{duration,delay,easing:'cubic-bezier(.2,.72,.22,1)',fill:'backwards'})
}
function appear(el,offset=10,delay=0){
 motion(el,[{opacity:.2,translate:'0 '+offset+'px'},{opacity:1,translate:'0 0'}],360,delay)
}
function buildOrbit(){

 // Concentric petal outlines and a slow dotted orbit.
 let path='',dots=''
 for(let i=0;i<360;i++){
  const a=tau*i/360,r=126+3.5*Math.cos(12*a)
  path+=(i?'L':'M')+(150+r*Math.cos(a)).toFixed(2)+' '+(150+r*Math.sin(a)).toFixed(2)
  if(i%5===0){
   const x=150+142*Math.cos(a),y=150+142*Math.sin(a)
   dots+=i%60===0?'<path transform="translate('+x+' '+y+')" d="M0 -8 Q1 -1 7 0 Q1 1 0 8 Q-1 1 -7 0 Q-1 -1 0 -8" fill="#fff3ae"/>':'<circle cx="'+x+'" cy="'+y+'" r="1.35" fill="white"/>'
  }
 }
 const tides=Array.from({length:5},(_,i)=>'<path class="tide" d="'+path+'Z" style="--lag:-'+(i*1.2)+'s;--radius:'+(1+i*.14)+'"/>').join('')
 $('orbit').innerHTML='<svg viewBox="0 0 300 300">'+tides+'<circle class="moonDisc" cx="150" cy="150" r="104"/><g class="rim">'+dots+'</g></svg>'
}
compact.addEventListener('change',buildOrbit)
buildOrbit()
let previousMode='',previousTitle=''
function updateScene(){
 selectScene()
 if(previousMode!==mode){
  motion($('play').querySelector('svg'),[{scale:.62,opacity:.2,rotate:'-24deg'},{scale:1,opacity:1,rotate:'0deg'}])
  motion($('orbit').firstChild,[{scale:.84,opacity:.38},{scale:1,opacity:1}],900)
  appear($('tip'),5)
 }
 if(previousTitle!==$('label').textContent){
  motion($('label').firstChild,[{opacity:0,translate:'0 -46px'},{opacity:1,translate:'0 4px',offset:.76},{opacity:1,translate:'0 0'}],680,previousTitle?0:240)
  if(previousTitle&&mode==='listen')ripple(.5,.5)
 }
 previousMode=mode
 previousTitle=$('label').textContent
}
function panelMotion(title,inside){
 modal.querySelector('#content').scrollTop=0
 const nav=document.querySelectorAll('nav button')
 const index=title==='我的曲单'||title==='导入的音乐'?1:/日记|记录耳鸣|困扰/.test(title)?2:0
 nav.forEach((b,i)=>b.classList.toggle('active',i===index))
 if(inside)appear($('content'),14)
 modal.querySelectorAll('button.item,.mood,label').forEach((el,i)=>{
  if(i<10)appear(el,10,40+i*28)
 })
}
modal.addEventListener('close',()=>{
 if(!modal.open)document.querySelectorAll('nav button').forEach((b,i)=>b.classList.toggle('active',!i))
})
modal.addEventListener('change',e=>{
 if(e.target.matches('select'))appear(e.target,3)
})
modal.addEventListener('input',e=>{
 if(e.target.id==='gain'){
  const output=e.target.nextElementSibling
  output.style.color='var(--blue)'
  output.style.scale=1+e.target.value/700
 }
})
let gripStart=0
$('grip').onpointerdown=e=>{
 if(!e.isPrimary)return
 gripStart=e.clientY
 $('grip').setPointerCapture(e.pointerId)
}
$('grip').onpointermove=e=>{
 if(moving()&&$('grip').hasPointerCapture(e.pointerId))
  modal.style.translate='0 '+Math.max(0,e.clientY-gripStart)+'px'
}
function finishSheet(e){
 if(!e.isPrimary)return
 const delta=Math.max(0,e.clientY-gripStart)
 modal.style.translate=''
 if(delta>65&&e.type==='pointerup')modal.close()
 else motion(modal,[{translate:'0 '+delta+'px'},{translate:'0 0'}],260)
}
$('grip').onpointerup=$('grip').onpointercancel=finishSheet

// Stroking the illustration draws a short trail without retriggering the song.
const pet=$('pet')
let stroke=null,lastStar=0
function twinkle(e){
 if(!moving()||performance.now()-lastStar<60)return
 lastStar=performance.now()
 const box=pet.getBoundingClientRect(),s=document.createElement('span')
 s.textContent='✦';s.setAttribute('aria-hidden','true')
 s.style.cssText='position:absolute;pointer-events:none;color:#fff6b8;text-shadow:0 1px 5px #ea9193;font-size:26px;line-height:1'
 s.style.left=(e.clientX-box.left-12)+'px'
 s.style.top=(e.clientY-box.top-12)+'px'
 pet.append(s)
 const a=motion(s,[{opacity:0,transform:'scale(.35)'},{opacity:1,offset:.28},{opacity:0,transform:'translateY(-48px) rotate(70deg) scale(.7)'}],950)
 if(a)a.onfinish=()=>s.remove()
 else s.remove()
}
pet.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 stroke=e.pointerId
 pet.setPointerCapture(stroke)
 twinkle(e)
}
pet.onpointermove=e=>{
 if(e.pointerId!==stroke)return
 const box=pet.getBoundingClientRect()
 const x=Math.max(0,Math.min(1,(e.clientX-box.left)/box.width))
 twinkle(e)
 if(moving())$('orbit').style.translate=(x-.5)*22+'px 0'
 if(performance.now()-lastTouch>120)ripple(x,.5)
}
pet.onlostpointercapture=()=>{
 stroke=null
 const from=$('orbit').style.translate
 $('orbit').style.translate=''
 if(from)motion($('orbit'),[{translate:from},{translate:'0 0'}],650)
}
function changeSky(){
 const stage=document.querySelector('.stage')
 const before=getComputedStyle(stage).backgroundImage
 night()
 if(!moving())return
 motion($('theme').firstChild,[{rotate:'-70deg',scale:.5},{rotate:'0deg',scale:1}],650)
 const veil=document.createElement('div')
 veil.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:-1'
 veil.style.backgroundImage=before
 stage.prepend(veil)
 motion(veil,[{clipPath:'circle(145% at 90% 0)'},{clipPath:'circle(0% at 90% 0)'}],740).onfinish=()=>veil.remove()
}

pet.onpointerup=e=>{
 if(performance.now()>consumeClick&&stroke===e.pointerId&&mode!=='listen')togglePlay()
}

function initSky(){
 const scene=document.querySelector('.stage'),sky=$('stardust')
 for(let i=0;i<112;i++){
  const s=document.createElement('i')
  s.style.cssText='left:'+((i*.618034)%1)*100+'%;top:'+((i*37.43)%101)+'%;--size:'+(i%5===4?9+i%7:1+i%3)+'px;--period:'+(2+i%5)+'s'
  sky.append(s)
 }
 let drag=null,last=0
 function paintSky(e){
  if(!moving())return
  const box=scene.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top
  const now=performance.now()
  if(now-last<42)return
  last=now
  const mark=document.createElement('span')
  mark.className='trail';mark.textContent='✦';mark.setAttribute('aria-hidden','true')
  mark.style.cssText='left:'+x+'px;top:'+y+'px;font-size:'+(16+Math.random()*17)+'px'
  scene.append(mark)
  motion(mark,[{opacity:0,scale:.35},{opacity:1,scale:1,offset:.22},{opacity:0,scale:.5,translate:'0 -55px',rotate:'70deg'}],1300).onfinish=()=>mark.remove()
  if(now-lastTouch>100)ripple(Math.max(0,Math.min(1,x/box.width)),.5)
 }
 scene.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  const box=scene.getBoundingClientRect()
  if(mode!=='listen'){
   scene.style.setProperty('--x',(e.clientX-box.left)+'px')
   scene.style.setProperty('--y',(e.clientY-box.top)+'px')
  }
  if(e.target.closest('button'))return
  scene.setPointerCapture(e.pointerId)
  drag=e.pointerId
  paintSky(e)
 })
 scene.onpointermove=e=>{if(e.pointerId===drag)paintSky(e)}
 scene.onpointerup=e=>{
  if(e.pointerId!==drag)return
  drag=null
  if(performance.now()<consumeClick)return
  if(mode!=='listen')togglePlay()
 }
 scene.onpointercancel=()=>{drag=null}
}


const backdrop=$('scenery'),brush=backdrop.getContext('2d'),stage=document.querySelector('.stage')
let sceneIndex=-1,W=0,H=0,cx=0,cy=0
function stepSong(direction){
 chooseSong(order[(order.indexOf(song)+direction+order.length)%order.length])
}
function selectScene(){
 const index=activeMidi?50:song
 stage.style.setProperty('--tint','0deg')
 if(index===sceneIndex)return
 const [,h,s,l]=paintings[index],haze='#'+h,sky='#'+s,light='#'+l
 const before=getComputedStyle($('nightfall')).backgroundImage
 stage.style.setProperty('--haze',haze)
 stage.style.setProperty('--sky',sky)
 stage.style.setProperty('--light',light)
 if(sceneIndex!==-1&&moving()){
  const old=document.createElement('div')
  old.style.cssText='position:absolute;inset:0;z-index:-1;pointer-events:none'
  old.style.backgroundImage=before
  $('nightfall').after(old)
  const origin=cx+'px '+cy+'px'
  motion(old,[{clipPath:'circle(150% at '+origin+')'},{clipPath:'circle(0% at '+origin+')'}],1050).onfinish=()=>old.remove()
  motion(backdrop,[{clipPath:'circle(0% at '+origin+')',opacity:0},{clipPath:'circle(150% at '+origin+')',opacity:1}],1200)
 }
 sceneIndex=index
}
function sizeScene(){
 const scale=Math.min(devicePixelRatio,compact.matches?1.35:1.5,Math.sqrt(2500000/(backdrop.clientWidth*backdrop.clientHeight||1)))
 W=backdrop.clientWidth;H=backdrop.clientHeight
 backdrop.width=Math.round(W*scale);backdrop.height=Math.round(H*scale)
 brush.setTransform(scale,0,0,scale,0,0)
 const a=document.querySelector('.art').getBoundingClientRect(),b=stage.getBoundingClientRect()
 cx=a.left-b.left+a.width/2;cy=a.top-b.top+a.height/2
 redraw()
}
const sin=Math.sin,cos=Math.cos
