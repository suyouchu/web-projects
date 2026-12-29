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
piano:'M3 4h18v16H3zM9 14v6m6-6v6M8 4v9h2V4m4 0v9h2V4',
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
if(!document.querySelector('link[data-scene-style]')){const sceneStyle=document.createElement('link');sceneStyle.rel='stylesheet';sceneStyle.href='style.css?v=scene-live13';sceneStyle.dataset.sceneStyle='1';document.head.append(sceneStyle)}
const $=s=>document.getElementById(s), modal=$('modal'),hint=$('hint'),vol={value:22},letters='ASDFGHJKL;', pitches=[0,2,4,5,7,9,11,12,14,16]
const tunes=[
['月夜牧场','0245 42  1354 21  0247 54  3210    ','0235 47  1356 54  0425 42  3100    '],
['小星星','0044554 3322110 4433221 4433221 0044554 3322110 '],
['欢乐颂'],
['两只老虎','01200120234 234 454320454320040 040 '],
['云朵散步','420 124 532 235 674 542 310 0   ','457 542 532 123 457 542 310 0   '],
['晚风来信','754 245 643 134 532 024 321 0   ','754 257 643 135 532 054 321 0   ']]
let saved=true
function read(k,f){try{return JSON.parse(localStorage.getItem('moo-'+k))??f}catch{return f}}
function save(k,v){try{localStorage.setItem('moo-'+k,JSON.stringify(v))}catch{saved=false}}
let song=read('song',1),prefs=read('prefs',{soft:true,bed:false,speed:1,time:0,lower:false}),log=read('log',[]),dark=read('night',false)
let imported=null,activeMidi=false,originTime=0,rate=1,lights=new Set(),groupBus
const full=()=>prefs.solo!==1
let mode='',pos=0,timer,end=0,ctx,bus,voices=new Set()
function audio(){
 if(!ctx){ctx=new AudioContext();bus=ctx.createGain();bus.connect(ctx.destination);volume()}
 if(ctx.state==='suspended')ctx.resume()
}
function volume(){
 const v=+vol.value
 if(bus)bus.gain.setTargetAtTime(v/100*(end?Math.max(0,Math.min(1,(end-Date.now())/8000)):1),ctx.currentTime,.015)
}
const assetBase='https://annbutterfly.github.io/cow-piano-v2/';
const initialCowImage=$('cow')&&$('cow').src;
const assetUrl=file=>file==='8.webp' ? (initialCowImage||assetBase+file) : assetBase+file;
const COW_AI_ENDPOINT='https://cow-tinnitus-ai-proxy.limitlessray128.chatgpt.site';
const cowConversation=[];
async function askCowModel(raw){
 const userMessage={role:'user',content:String(raw||'').trim().slice(0,1500)};
 cowConversation.push(userMessage);
 const response=await fetch(COW_AI_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:cowConversation.slice(-16),context:tinnitusMemory})});
 if(!response.ok)throw new Error('model request failed');
 const data=await response.json();
 const reply=String(data.reply||'').trim();
 if(!reply)throw new Error('empty model reply');
 cowConversation.push({role:'assistant',content:reply});
 if(cowConversation.length>16)cowConversation.splice(0,cowConversation.length-16);
 return reply;
}
const cowNames=['弹琴','听歌','跳过星星','月亮摇篮','收到','好耶','抱抱','没电了','我在听','晚安']
let reactionTimer,requestId=0
function currentCow(){
 if(mode==='pause')return dark?9:7
 return dark?3:mode==='listen'?1:0
}
function showCow(id=currentCow(),duration=0){
 clearTimeout(reactionTimer)
 const serial=++requestId, img=new Image()
 img.onload=()=>{
  if(serial!==requestId)return
  const cow=$('cow')
  cow.src=img.src
  cow.alt='小牛 · '+cowNames[id]
  $('pet').ariaLabel=cow.alt+'，摸摸小牛'
  if(duration)reactionTimer=setTimeout(()=>showCow(),duration)
 }
 img.onerror=()=>{if(serial===requestId){img.onerror=null;img.src=($('cow')&&$('cow').src)||assetUrl('8.webp')}}
 img.src=assetUrl(id+'.webp')
}
let speechTimeout,petCount=0
const calm=matchMedia('(prefers-reduced-motion: reduce)')
function say(words,ms=2300){
 clearTimeout(speechTimeout)
 $('speech').textContent=words
 if(words&&ms)speechTimeout=setTimeout(()=>say(''),ms)
}
function react(symbol='♪',strong=false){
 const spark=$('spark'),cow=$('cow')
 spark.textContent=symbol
 if(calm.matches)return
 for(const el of [cow,spark])for(const a of el.getAnimations())a.cancel()
 cow.animate([{transform:'rotate(-4deg)'},{transform:strong?'translateY(-12px) rotate(2deg)':'translateY(-4px) rotate(-1deg)',offset:.42},{transform:'rotate(-4deg)'}],{duration:strong?490:330,easing:'ease-in-out'})
 spark.animate([{opacity:0,transform:'translateY(8px) scale(.6)'},{opacity:1,offset:.25},{opacity:0,transform:'translateY(-38px) rotate(15deg)'}],{duration:strong?900:550})
}
$('pet').onclick=()=>{
 react('♥',true)
 showCow([6,2,5,4,8,7,9][petCount++%7],2600)
 say('')
}
function note(n,pad=false,melody=false,flash=390,back=0){
 audio()
 const t=ctx.currentTime,f=261.626*Math.pow(2,(n-(prefs.lower?12:0))/12)
 for(const [h,a] of pad?[[1,.056],[1.5,.032]]:[[1,.31],[2,.103],[3,.046],[4,.018],[5,.009]]){
 const o=ctx.createOscillator(),g=ctx.createGain(),dur=pad?4.7:2.4
 o.frequency.value=f*h;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a*(back||1),t+(pad?.65:prefs.soft?.045:.008));g.gain.exponentialRampToValueAtTime(.00001,t+dur/Math.sqrt(h))
 o.connect(g).connect(bus);o.start();o.stop(t+dur);voices.add(o);o.onended=()=>voices.delete(o)
 }
 if(!pad&&!back){
  react()
  const key=$('k'+(n<0||n>16?((n%12)+12)%12:n)), state=melody?'melody':'on'
  if(key){
   clearTimeout(key[state+'Timer'])
   key.classList.add(state)
   key[state+'Timer']=setTimeout(()=>key.classList.remove(state),state==='melody'?flash/prefs.speed:280)
  }
 }
}
function clearKeys(){document.querySelectorAll('.key').forEach(k=>k.classList.remove('on','melody'))}
function stop(){
 if(activeMidi&&mode==='listen'&&ctx)imported.offset=Math.max(0,(ctx.currentTime-originTime)*rate)
 for(const id of lights)clearTimeout(id)
 lights.clear()
 if(groupBus){groupBus.disconnect();groupBus=null}
say('');clearTimeout(timer);end=0;clearKeys();for(const o of voices)o.stop();voices.clear();volume()}
function paint(){
 document.body.classList.toggle('dark',dark);document.body.classList.toggle('playing',mode==='listen')
 $('play').ariaLabel=mode==='listen'?'暂停':mode==='pause'?'继续播放':'播放'
 hint.textContent=''
 $('theme').innerHTML=icon(dark?'sun':'moon')
 showCow()
 $('label').innerHTML=icon('sound'); $('label').append(mode?(activeMidi?imported.name:tunes[song][0]):'')
}
function night(){dark=!dark;save('night',dark);paint();if(dark&&!mode)showCow(9,2200)}
function home(){
 if(experienceOpen)endExperience();
 stop();mode='';paint();$('calmField')?.classList.remove('playing');
 const title=$('calmField')?.querySelector('strong'),subtitle=$('calmField')?.querySelector('small');
 if(title)title.textContent='轻触一下';
 if(subtitle)subtitle.textContent='让声音慢慢铺开';
}
function togglePlay(){mode==='listen'?pause():listen(mode==='pause')}
function listen(resume=false){
 stop();audio();mode='listen';document.body.dataset.trackMotion=activeMidi?'midi':String((song%4+4)%4);renderTrackPlayground();if(!resume)pos=0
 if(prefs.time)end=Date.now()+prefs.time*60000
 paint()
 if(activeMidi)return midiStart(resume)
 deadline=performance.now();tick()
}
// Each cell is an eighth note. MIDI pitch, with grouped attacks for chords.
// J.-B. Weckerlin, Chansons et rondes enfantines (1885), pp. 2, 85.
// https://tof.kan.bzh/docs/TO-F-Pdf/TO-F-Ouvrages/Weckerlin-Rondes-Enfantines.pdf
const bars=(...rows)=>rows.flatMap(r=>r.split('|').flatMap(m=>m.split(' ').map(c=>c==='-'?[]:c.split('+').map(Number))))
const starA='65 - 65 -|72 - 72 -|74 - 74 -|72 - - -|70 - 70 -|69 - 69 -|67 - 67 -|65 - - -'
const starB='72 - 72 -|70 - 70 -|69 - 69 -|67 - 67 -'
const star={ms:245,lead:bars(starA,starB,starB,starA),
 left:bars('- 53 57 60|- 57 60 65|- 58 62 65|- 57 60 65|- 55 60 64|- 53 57 60|58 - 55 -|53+57 - - -',
 '- 65 62 60|- 67 64 60|- 65 60 57|- 60 64 60',
 '- 65 62 60|- 67 64 60|- 65 60 57|- 60 64 60',
 '- - 72 -|62+65 - 62+65 -|58+66 - 58+67 -|60+65 - - -|60+65 - 62+65 -|60+64 - 60+64 -|57+60 - 57+60 -|53+57 - - -'),
 inner:bars('- - - -|- - - -|- - - -|- - - -|- - - -|- - - -|- - 64 -|- - - -',
 ...Array(3).fill('- - - -|- - - -|- - - -|- - - -'),
 '64 - 63 -|62 - 62 -|60 - - -|- - - -') }
const fr='65 - 67 -|69 - 65 -|65 - 67 -|69 - 65 -|69 - 70 -|72 - - -|69 - 70 -|72 - - -|72 74 72 70|69 - 65 -|72 74 72 70|69 - 65 -|65 - 60 -|65 - - -|65 - 60 -|65 - - -'
const tiger={ms:225,lead:bars(fr,'69 72 70 67|69 72 77 -|69 72 70 67|69 - - -'),
 echo:bars('- - - -|- - - -|- - - -|- - - -',fr),
 left:bars('53 - 60 -|65 - - -|53 - 60 -|65 - - -|53 - 55 -|57 - 53 -|53 - 55 -|57 - 53 -',
 '41+53 - 43+55 -|45+57 - - -|41+53 - 43+55 -|45+57 - - -',
 '41 48 55 48|41 48 57 48|41 48 55 48|41 48 57 48|41 48 55 48|41 48 53 48|41 48 55 48|41 48 53 -'),
 inner:bars('- - - -|- - - -|- - - -|- - - -|65 - 67 -|65 - - -|65 - 67 -|65 - - -',
 '60+65+69 - 60+64+69 -|60+65 - - -|60+65+69 - 60+64+69 -|60+65 - - -',
 '60+69+72 - 64+70+72 -|60+69+72 - - -|60+69+72 - 64+70+72 -|60+69+72 - - -',
 '60 - 64 -|60 - 69 -|60 - 64 -|60 - 60 -')}
// Beethoven, Symphony 9 op.125 (1824), finale mm.165–188.
// Piano reduction of the theme and lower voices, transposed D to G.
const A='66 - - - 67 - 69 -|69 - 67 - 66 - 64 -|62 - 62 - 64 - 66 -'
const B='64 - - 64 66 - 62 -|64 - 66 67 66 - 62 -|64 - 66 67 66 - 64 -|62 - 64 - 57 - 66 -|66 - - - 67 - 69 -|69 - 67 - 66 - 64 -|62 - 62 - 64 - 66 -|64 - - 62 62 - - -'
const bass='50 - - - 52 - 54 -|54 - 52 - 50 - 45 -|50 - 50 - 49 - 50 -'
const bridge='50 - - - 50 - 49 -|50 - 50 - 49 - 50 -|50 - 52 54 59 - 57 -|57 - 54 - 57 - 59 -|59 - 50 - 52 - 54 -|54 - 52 - 50 - 45 -|50 - 50 - 49 - 50 -|45 - - 50 50 - - -'
const joy={ms:245,lead:bars(A,'66 - - 64 64 - - -',A,'64 - - 62 62 - - -',B,B),
 left:bars(bass,'52 - - 45 45 - - -',bass,'45 - - 50 50 - - -',bridge,bridge)}
for(const lane of [joy.lead,joy.left])for(const chord of lane)if(chord.length)chord[0]+=5
// J.S. Bach, Das Wohltemperierte Clavier I (1722), BWV 846, Praeludium, mm.1–35.
// Public domain transcription: Mutopia, wtk1-prelude1, Tobias Erbsland.
const prelude={ms:177,lead:[],left:[],flow:true}
function attack(n){return n==null?[]:[n]}
const broken=[
[60,64,67,72,76],[60,62,69,74,77],[59,62,67,74,77],[60,64,67,72,76],
[60,64,69,76,81],[60,62,66,69,74],[59,62,67,74,79],[59,60,64,67,72],
[57,60,64,67,72],[50,57,62,66,72],[55,59,62,67,71],[55,58,64,67,73],
[53,57,62,69,74],[53,56,62,65,71],[52,55,60,67,72],[52,53,57,60,65],
[50,53,57,60,65],[43,50,55,59,65],[48,52,55,60,64],[48,55,58,60,64],
[41,53,57,60,64],[42,48,57,60,63],[44,53,59,60,62],[43,53,55,59,62],
[43,52,55,60,64],[43,50,55,60,65],[43,50,55,59,65],[43,51,57,60,66],
[43,52,55,60,67],[43,50,55,60,65],[43,50,55,59,65],[36,48,55,58,64]]
function phrase(notes){
 notes.forEach((n,i)=>{prelude.lead.push(attack(i<2?null:n));prelude.left.push(attack(i<2?n:null))})
}
for(const [a,b,c,d,e] of broken)for(let i=0;i<2;i++)phrase([a,b,c,d,e,c,d,e])
phrase([36,48,53,57,60,65,60,57,60,57,53,57,53,50,53,50])
phrase([36,47,67,71,74,77,74,71,74,71,67,71,62,65,64,62])
prelude.lead.push([72]);prelude.left.push([36,48,64,67])
for(let i=1;i<16;i++){prelude.lead.push([]);prelude.left.push([])}
// Christian Petzold, Anna Magdalena Bach's 1725 notebook, Anh.114/115.
// Public domain scores: Mutopia anna-magdalena-04, anna-magdalena-05, Allen Garvin.
// Each bar has six eighth-note slots. Underscore sustains a slot.
function dance(ms,right,bass){
 function expand(line){
 const parts=line.trim().split('|').map(bar=>bar.trim().split(/ +/).map(t=>t==='_'?[]:t.split('+').map(Number)))
 if(parts.length!==32||parts.some(b=>b.length!==6))throw Error('Meter')
 const a=parts.slice(0,16).flat(),b=parts.slice(16).flat()
 return [...a,...a,...b,...b]
 }
 return {ms,lead:expand(right),left:expand(bass)}
}
const major=dance(260,
'74 _ 67 69 71 72|74 _ 67 _ 67 _|76 _ 72 74 76 78|79 _ 67 _ 67 _|'+
'72 _ 74 72 71 69|71 _ 72 71 69 67|66 _ 67 69 71 67|69 _ _ _ _ _|'+
'74 _ 67 69 71 72|74 _ 67 _ 67 _|76 _ 72 74 76 78|79 _ 67 _ 67 _|'+
'72 _ 74 72 71 69|71 _ 72 71 69 67|69 _ 71 69 67 66|67 _ _ _ _ _|'+
'83 _ 79 81 83 79|81 _ 74 76 78 74|79 _ 76 78 79 74|73 _ 71 73 69 _|'+
'69 71 73 74 76 78|79 _ 78 _ 76 _|78 _ 69 _ 73 _|74 _ _ _ _ _|'+
'74 _ 67 66 67 _|76 _ 67 66 67 _|74 _ 72 _ 71 _|69 67 66 67 69 _|'+
'62 64 66 67 69 71|72 _ 71 _ 69 _|71 74 67 _ 66 _|67 _ _ _ _ _',
'55+59+62 _ _ _ 57 _|59 _ _ _ _ _|60 _ _ _ _ _|59 _ _ _ _ _|'+
'57 _ _ _ _ _|55 _ _ _ _ _|62 _ 59 _ 55 _|62 _ 50 60 59 57|'+
'59 _ _ _ 57 _|55 _ 59 _ 55 _|60 _ _ _ _ _|59 _ 60 59 57 55|'+
'57 _ _ _ 54 _|55 _ _ _ 59 _|60 _ 62 _ 50 _|55 _ _ _ 43 _|'+
'55 _ _ _ _ _|54 _ _ _ _ _|52 _ 55 _ 52 _|57 _ _ _ 45 _|'+
'57 _ _ _ _ _|59 _ 62 _ 61 _|62 _ 54 _ 57 _|62 _ 50 _ 60 _|'+
'59 _ 62 _ 59 _|60 _ 64 _ 60 _|59 _ 57 _ 55 _|62 _ _ _ _ _|'+
'50 _ _ _ 54 _|52 _ 55 _ 54 _|55 _ 47 _ 50 _|55+59+62 _ 50 _ 43 _')
const minor=dance(295,
'82 _ 81 _ 79 _|81 _ 74 _ 74 _|79 _ 67 69 70 72|74 _ _ _ _ _|'+
'75 _ 77 75 74 72|74 _ 75 74 72 70|72 _ 74 72 70 72|69 _ _ _ _ _|'+
'82 _ 81 _ 79 _|81 _ 74 _ 74 _|79 _ 67 69 70 72|74 _ _ _ _ _|'+
'77 _ 79 77 75 74|75 _ 77 75 74 72|74 _ 79 _ 72 _|70 _ _ _ _ _|'+
'74 _ 70 72 74 76|77 _ 79 _ 81 _|82 _ 79 81 82 79|81 _ 79 81 77 _|'+
'65 67 69 70 72 74|75 _ 74 _ 72 _|77 _ 70 _ 69 _|70 _ _ _ _ _|'+
'67 _ 74 72 74 _|67 _ 75 74 75 _|67 74 66 72 67 70|69 _ _ _ _ _|'+
'63 64 66 67 69 70|72 _ 70 _ 69 _|70 72 74 67 66 _|67 _ _ _ _ _',
'55 _ _ _ _ _|53 _ _ _ _ _|51 _ _ _ _ _|50 _ 62 60 58 57|'+
'55+58 _ _ _ 57 _|58 _ _ _ 55 _|57 _ 54 _ 55 _|50 _ 62 60 58 57|'+
'55 _ _ _ _ _|53 _ _ _ _ _|51 _ _ _ _ _|50 _ 62 60 59 57|'+
'59+62 _ _ _ 55 _|60 _ 57 _ 53 _|58 _ 51 _ 53+57 _|58+62+65 _ _ _ 46 _|'+
'58 _ _ _ _ _|57 _ 55 _ 53 _|55 _ 48 _ 46 _|53 _ _ _ _ _|'+
'57 _ 55 _ 53 _|55 _ 53 _ 51 _|50 _ 51 _ 53 _|46 _ 62 _ 60 _|'+
'59+62 _ _ _ _ _|60 _ _ _ _ _|58 _ 57 _ 55 _|62 _ 57 55 54 48|'+
'50 _ _ _ _ _|51 _ 50 _ 46 _|45 _ 46 _ 50 _|55+59+62 _ _ _ 43 _')
// Subdivide the two sixteenths in bar 31 on both passes.
minor.ms/=2
for(const part of ['lead','left'])minor[part]=minor[part].flatMap(chord=>[chord,[]])
for(const offset of [46*12,62*12]){
 minor.lead.splice(offset,12,[70],[],[72],[74],[67],[],[],[],[66],[],[],[])
}
const credits=['巴赫 · BWV 846','佩措尔德 · BWV Anh. 114','佩措尔德 · BWV Anh. 115']
tunes.push(['C大调前奏曲'],['G大调小步舞曲'],['G小调小步舞曲'])
const duos=[null,star,joy,tiger,null,null,prelude,major,minor]
const scores=tunes.map(([name,...parts])=>parts.join(''))
let deadline=0
function ensemble(piece){
 const i=pos++,ms=piece.ms/prefs.speed
 const lead=piece.lead[i][0]
 if(lead!=null)note(lead-60,false,true,piece.ms*(piece.lead[i+1]?.length?0.8:1.65))
 if(full()){
  const struck=new Set([lead])
  for(const lane of [piece.echo,piece.inner,piece.left]){
   if(!lane)continue
   for(const n of lane[i]){
    if(struck.has(n))continue
    struck.add(n)
    note(n-60,false,false,0,piece.flow ? .7 : lane===piece.echo ? .58 : .46)
   }
  }
 }
 const now=performance.now()
 deadline=Math.max(deadline,now-40)+ms
 timer=setTimeout(tick,Math.max(1,deadline-now))
}
function tick(){
 if(end&&Date.now()>=end){home();showCow(9,3500);return}
 volume();hint.textContent=end?'剩余 '+Math.ceil((end-Date.now())/60000)+' 分钟 · 结束时渐弱':''
 const piece=duos[song], seq=piece?piece.lead:scores[song]
 if(pos>=seq.length){
  if(!end){mode='';pos=0;paint();showCow(5,1800);return}
  pos=0
 }
 if(piece)return ensemble(piece)
 const step=480
 const q=seq[pos]
 if(q!==' '){note(pitches[+q],false,true,seq[pos+1]===' '?390:step*.82);if(full()&&prefs.bed&&pos%(step<480?8:4)===0)note(pitches[+q]-12,true)}
 pos++
 timer=setTimeout(tick,step/prefs.speed)
}
function pause(){stop();mode='pause';paint();$('calmField')?.classList.remove('playing')}
function press(n){note(n);if(mode!=='listen')showCow(4,1400)}
const experienceScenes=[
 {kicker:'ENTER THE NIGHT',title:'把耳鸣交给夜色',text:'轻触或拖动，进入一段睡前陪伴',timer:'06:00'},
 {kicker:'A QUIET PLACE',title:'让外界慢一点',text:'星点会跟着你的拖动缓慢漂移',timer:'05:57'},
 {kicker:'RESETTING THE SYSTEM',title:'呼吸，慢慢回到身体',text:'圆环会随着旋律轻轻转动',timer:'05:42'},
 {kicker:'SOUND LIKE WATER',title:'让声音铺开',text:'横向拖动，跟着波纹走',timer:'05:28'},
 {kicker:'GOOD NIGHT',title:'今晚先睡一会儿',text:'需要时再回来记录耳鸣',timer:'05:12'}
]
let experienceOpen=false,experienceScene=0,experiencePointerX=0,experiencePointerMoved=false
const sleepScene=$('sleepScene')
function renderExperience(){
 if(!sleepScene)return
 const data=experienceScenes[experienceScene]
 sleepScene.dataset.scene=String(experienceScene)
 $('sceneKicker').textContent=data.kicker
 $('sceneTitle').textContent=data.title
 $('sceneText').textContent=data.text
 $('sceneTimer').textContent=data.timer
 $('sceneAdvance').textContent=experienceScene===0?'进入夜色':experienceScene===4?'回到夜色':'下一幕'
 document.querySelectorAll('.sleep-dots [role="tab"]').forEach((dot,i)=>{dot.setAttribute('aria-selected',String(i+1===experienceScene));dot.tabIndex=i+1===experienceScene?0:-1})
 sleepScene.setAttribute('aria-label',data.title)
}
function setExperienceScene(next){
 experienceScene=Math.max(0,Math.min(4,+next||0))
 renderExperience()
}
function advanceExperience(){setExperienceScene(experienceScene>=4?1:experienceScene+1)}
function startExperience(){
 if(!sleepScene)return
 experienceOpen=true;experienceScene=1
 if(sleepScene.parentElement!==document.body)document.body.append(sleepScene)
 document.body.classList.add('sleep-open')
 sleepScene.classList.add('is-open');sleepScene.setAttribute('aria-hidden','false')
 $('calmField')?.setAttribute('aria-label','停止安抚旋律')
 renderExperience()
 sleepScene.querySelector('.sleep-scene-close')?.focus({preventScroll:true})
}
function endExperience(){
 if(!sleepScene)return
 experienceOpen=false;document.body.classList.remove('sleep-open')
 sleepScene.classList.remove('is-open');sleepScene.setAttribute('aria-hidden','true')
 $('calmField')?.classList.remove('playing');$('calmField')?.setAttribute('aria-label','开始安抚旋律')
 const title=$('calmField')?.querySelector('strong'),subtitle=$('calmField')?.querySelector('small')
 if(title)title.textContent='轻触一下';if(subtitle)subtitle.textContent='让声音慢慢铺开'
 hint.textContent='轻触或拖动，让小牛开始一段安抚旋律'
 if(mode==='listen')pause()
 $('calmField')?.focus({preventScroll:true})
}
function soothe(){
 const field=$('calmField'); if(!field)return
 field.classList.add('playing')
 hint.textContent='正在播放安抚片段 · 可以轻轻拖动'
 const title=field.querySelector('strong'),subtitle=field.querySelector('small')
 if(title)title.textContent='声音正在铺开'
 if(subtitle)subtitle.textContent='轻轻拖动，跟着波纹呼吸'
 if(!experienceOpen)startExperience()
 if(mode!=='listen')listen()
 showCow(1,2600)
}
const calmField=$('calmField')
if(calmField){
 calmField.addEventListener('pointerdown',e=>{e.preventDefault();calmField.setPointerCapture?.(e.pointerId);if(!experienceOpen)soothe()})
 calmField.addEventListener('pointermove',e=>{if(e.buttons)calmField.style.setProperty('--drag-shift',Math.max(-24,Math.min(24,(e.offsetX-calmField.clientWidth/2)/8))+'px')})
 const resetDrag=()=>calmField.style.setProperty('--drag-shift','0px')
 calmField.addEventListener('pointerup',resetDrag);calmField.addEventListener('pointercancel',resetDrag)
 calmField.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!experienceOpen)soothe()}})
}
if(sleepScene){
 sleepScene.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;experiencePointerX=e.clientX;experiencePointerMoved=false;sleepScene.setPointerCapture?.(e.pointerId)})
 sleepScene.addEventListener('pointermove',e=>{if(!e.buttons)return;const dx=e.clientX-experiencePointerX;if(Math.abs(dx)>6)experiencePointerMoved=true;sleepScene.style.setProperty('--scene-drift',Math.max(-45,Math.min(45,dx/4))+'px')})
 sleepScene.addEventListener('pointerup',e=>{if(e.target.closest('button'))return;const dx=e.clientX-experiencePointerX;sleepScene.style.setProperty('--scene-drift','0px');if(Math.abs(dx)>42)setExperienceScene(experienceScene+(dx<0?1:-1));else if(experiencePointerMoved)advanceExperience()})
 sleepScene.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();endExperience()}else if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();advanceExperience()}else if(e.key==='ArrowLeft'){e.preventDefault();setExperienceScene(experienceScene-1)}})
 renderExperience()
}
window.addEventListener('keydown',e=>{
 if(modal.open||e.ctrlKey||e.altKey||e.metaKey||e.repeat)return
 if(e.key==='Escape')mode==='listen'?pause():home()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(mode==='listen')pause();else home()}})
home()

function show(title,html){
 const route=title==='我的曲单'?'songs':title==='耳鸣日记'?'diary':title==='和小牛聊聊'?'chat':title==='听一听'?'listen':title==='研究背景'?'research':title==='耳鸣名片'?'card':'panel'
 const stopLink=mode==='listen'?'<button class="link" onclick="modal.close();home()">立即停声</button>':''
 const kicker=route==='songs'?'SOUND LIBRARY':route==='diary'?'A SMALL DAILY LOG':route==='chat'?'TALK WITH THE COW':route==='listen'?'LISTEN WITH THE COW':route==='research'?'RESEARCH MAP':route==='card'?'TINNITUS CARD':'A QUIET MOMENT'
 modal.dataset.route=route
 modal.className='full-view '+route
 $('content').innerHTML='<div class="full-view-kicker">'+kicker+'</div><h2>'+title+'</h2><div class="full-view-body">'+html+stopLink+'</div>'
 if(!modal.open){modal.showModal();modal.scrollTop=0}
 requestAnimationFrame(()=>{if(route==='research')initResearchCanvas();if(route==='card')initTinnitusCard()})
}
modal.onclick=e=>{if(e.target===modal&&!(e.clientX>=modal.getBoundingClientRect().left&&e.clientX<=modal.getBoundingClientRect().right&&e.clientY>=modal.getBoundingClientRect().top&&e.clientY<=modal.getBoundingClientRect().bottom))modal.close()}
function songs(){
 show('我的曲单','<input id="localMid" type="file" hidden accept=".mid,.midi" onchange="loadMidi(this.files[0])"><div class="row"><button class="pill blue" onclick="document.getElementById(\'localMid\').click()">导入 MIDI</button><button id="mine" class="pill" onclick="midiPanel()"></button></div><small id="midError" role="status"></small>'+'<small>'+(read('song',null)===null?'选一首，听小牛弹。':'上次选择了《'+tunes[song][0]+'》')+'</small>'+[6,7,8,0,1,2,3,4,5].map(i=>`<button class="item" onclick="home();activeMidi=false;song=${i};save('song',song);modal.close();listen()"><span>${tunes[i][0]}${i>=6?"<small>"+credits[i-6]+"</small>":""}</span> ${!activeMidi&&i===song&&mode==='listen'?'正在播放':icon('listen')}</button>`).join('')+'<small>选择后立即播放。导入的 MIDI 仅本次使用。</small>')
 $('mine').style.display=imported?'':'none';if(imported)$('mine').textContent=imported.name
}
function select(label,k,items,value){
 return '<label>'+label+'<select id="'+k+'">'+items.map(([v,s])=>'<option value="'+v+'" '+(v==value?'selected':'')+'>'+s+'</option>').join('')+'</select></label>'
}
function settings(){
 show('听感调节','<label>音量<input type="range" id="gain" min="0" max="100" value="'+vol.value+'" oninput="this.nextElementSibling.value=this.value+&quot;%&quot;"><output>'+vol.value+'%</output></label>'+select('声音质感','soft',[[1,'柔一点'],[0,'清脆']],+prefs.soft)+select('播放声部','solo',[[0,'全部声部'],[1,'只听主旋律']],prefs.solo||0)+(activeMidi?trackControls():!duos[song]?select('伴奏','bed',[[0,'关闭'],[1,'轻柔长音']],+prefs.bed):'')+select('音调','lower',[[0,'原调'],[1,'低八度']],+prefs.lower)+select('速度','speed',[[.75,'慢一点'],[1,'原速'],[1.2,'快一点']],prefs.speed)+select('陪听定时','time',[[0,'播放一遍'],[1,'1 分钟'],[5,'5 分钟'],[15,'15 分钟'],[30,'30 分钟']],prefs.time)+'<small>定时播放会整首循环，应用设置或继续播放时重新计时，最后 8 秒渐弱。切到后台将停声。</small><button class="pill blue" onclick="applyPrefs()">应用设置</button>')
 if(activeMidi)trackNames()
}
function applyPrefs(){
 vol.value=+$('gain').value;volume()
 if(activeMidi)readTracks()
 for(const k of ['solo','soft','bed','duo','lower','speed','time'])if($(k))prefs[k]=+$(k).value
 save('prefs',prefs);modal.close()
 if(mode==='listen')listen(true)
}
const fields=[['听到的声音','说不清','蝉鸣声','嗡嗡声','嘶嘶声','其他'],['声音高低','说不清','偏低','中等','偏高'],['近一周的影响','说不清','没有影响','有些困扰','比较困扰','非常困扰']]
function record(){
 show('此刻，耳鸣有多困扰你？','<div class="moods">'+['轻微','有些困扰','很困扰'].map((v,i)=>'<button class="mood" aria-pressed="false" onclick="pickMood(this)"><img src="'+assetUrl([5,8,6][i]+'.webp')+'" alt=""><span>'+v+'</span></button>').join('')+'</div><div class="row"><button class="pill blue" id="saveMood" disabled onclick="addLog(this.value)">保存记录</button><button class="pill" onclick="details()">详细记录</button></div><small>仅保存在当前浏览器中。</small>')
}
function pickMood(b){
 for(const el of document.querySelectorAll('.mood'))el.setAttribute('aria-pressed',String(el===b))
 $('saveMood').disabled=false
 $('saveMood').value='此刻耳鸣 · '+b.textContent
}
function details(){
 show('记录耳鸣感受',fields.map(([q,...opts],i)=>select(q,'q'+i,opts.map(x=>[x,x]),'')).join('')+'<small>按感受填写就好。这是个人记录，不用于诊断。只保存在这台设备的当前浏览器中。</small><div class="row"><button class="pill blue" onclick="addLog(fields.map((_,i)=>$(\'q\'+i).value).join(\' · \'))">保存记录</button><button class="pill" onclick="modal.close()">跳过</button></div>')
}
function feedback(){
 if(mode==='listen')pause()
 vol.value=Math.min(+vol.value,12);volume()
 show('先歇一会儿','<img src="'+assetUrl('6.webp')+'" alt="抱抱">'+'<p>琴声已停。愿意记下刚才的感受吗？</p><div class="row">'+['太响','太尖','太重复','今天不想听'].map(v=>`<button class="pill" onclick="addLog('《'+(activeMidi?imported.name:tunes[song][0])+'》 · ${v}')">${v}</button>`).join('')+'</div>')
}
function addLog(v){
 log.unshift(new Date().toLocaleString('zh-CN')+' | '+v);save('log',log);records()
}
let diaryCursor=new Date(new Date().getFullYear(),new Date().getMonth(),1)
let diarySelected=''
function diaryKey(date){
 const y=date.getFullYear(),m=String(date.getMonth()+1).padStart(2,'0'),d=String(date.getDate()).padStart(2,'0')
 return y+'-'+m+'-'+d
}
function diaryParse(raw){
 const match=String(raw||'').match(/^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})/)
 if(!match)return null
 const date=new Date(+match[1],+match[2]-1,+match[3])
 return {raw,date,key:diaryKey(date),value:String(raw).split(' | ').slice(1).join(' | ')||String(raw)}
}
function diarySticker(value){
 if(/非常困扰|很困扰/.test(value))return '🫧'
 if(/有些困扰|比较困扰/.test(value))return '🌤️'
 if(/轻微|没有影响/.test(value))return '🌱'
 if(/太响|太尖/.test(value))return '🎧'
 return '✦'
}
function diaryShift(step){
 diaryCursor=new Date(diaryCursor.getFullYear(),diaryCursor.getMonth()+step,1)
 diarySelected=''
 records()
}
function diarySelect(key){
 diarySelected=key
 records()
}
function diaryCalendarCells(entries){
 const year=diaryCursor.getFullYear(),month=diaryCursor.getMonth()
 const first=new Date(year,month,1),days=new Date(year,month+1,0).getDate()
 const leading=(first.getDay()+6)%7
 const byDay={}
 entries.forEach(entry=>{(byDay[entry.key]||(byDay[entry.key]=[])).push(entry)})
 const cells=[]
 for(let i=0;i<leading;i++)cells.push('<span class="diary-day empty" aria-hidden="true"></span>')
 for(let day=1;day<=days;day++){
  const key=diaryKey(new Date(year,month,day)),items=byDay[key]||[],selected=key===diarySelected
  cells.push('<button class="diary-day '+(items.length?'has-entry ':'')+(selected?'selected':'')+'" onclick="diarySelect(\''+key+'\')" aria-label="'+year+'年'+(month+1)+'月'+day+'日'+(items.length?'，有'+items.length+'条记录':'')+'"><span class="day-number">'+day+'</span>'+(items.length?'<span class="day-sticker">'+diarySticker(items[items.length-1].value)+'</span>':'')+(items.length>1?'<b class="day-count">'+items.length+'</b>':'')+'</button>')
 }
 return cells.join('')
}
function records(confirm=false){
 const entries=log.map(diaryParse).filter(Boolean)
 const today=diaryKey(new Date())
 const fallback=entries[0]?.key||today
 const selected=diarySelected||fallback
 const selectedEntry=entries.filter(entry=>entry.key===selected)
 const title=diaryCursor.getFullYear()+'年'+(diaryCursor.getMonth()+1)+'月'
 const detailDate=selected.replace(/^(\d{4})-(\d{2})-(\d{2})$/,'$1年$2月$3日')
 const detail=selectedEntry.length
  ? '<div class="diary-detail"><div class="diary-detail-top"><strong>'+detailDate+'</strong><span>'+selectedEntry.length+'条记录</span></div><div class="diary-stickers">'+selectedEntry.map(entry=>'<span class="diary-sticker" title="'+entry.value+'">'+diarySticker(entry.value)+'</span>').join('')+'</div>'+selectedEntry.map(entry=>'<p class="diary-note">'+entry.value+'</p>').join('')+'</div>'
  : '<div class="diary-detail diary-empty-detail"><strong>'+detailDate+'</strong><p>这一天还没有记录。想写的时候，留下一枚小贴纸就好。</p></div>'
 show('耳鸣日记','<div class="row diary-actions"><button class="pill blue" onclick="record()">记录耳鸣感受</button>'+(log.length?'<button class="pill" onclick="'+(confirm?"log=[];save('log',log);diarySelected='';records()":"records(true)")+'">'+(confirm?'确认清空':'清空记录')+'</button>':'')+'</div><div class="diary-calendar"><div class="diary-month"><button class="diary-nav" onclick="diaryShift(-1)" aria-label="上个月">‹</button><strong>'+title+'</strong><button class="diary-nav" onclick="diaryShift(1)" aria-label="下个月">›</button></div><div class="diary-week">'+['一','二','三','四','五','六','日'].map(day=>'<span>'+day+'</span>').join('')+'</div><div class="diary-grid">'+diaryCalendarCells(entries)+'</div></div>'+detail+'<small>点击有贴纸的日期，可以查看当天的具体记录。记录只保存在当前浏览器。</small>')
}
const advice='<small>若耳鸣同时伴随突然听力下降，请立即去耳鼻喉科或急诊，争取在 24 小时内接受评估。<a href="https://www.nice.org.uk/guidance/ng155/chapter/Recommendations#referral" target="_blank" rel="noopener">NICE 指南 1.2.3</a></small>'
function guide(){
 show('怎么玩？','<p>轻触或拖动安抚区，小牛会回应你，并播放一段舒缓旋律。</p><p>点击播放按钮可暂停或继续，声音会在背景中慢慢铺开。</p><p>点「琴房」或按 Esc 停声并返回。切到后台会停止播放。曲目、调音偏好和可选记录保存在本机。</p><p>本网站提供音乐陪伴，不能诊断或治疗耳鸣。</p>'+advice)
}
const tinnitusMemory={
 topic:'',
 side:'',
 when:'',
 sound:'',
 impact:'',
 onset:'',
 hearing:'',
 turns:0
}
const tinnitusKnowledge={
 definition:'耳鸣是没有外界声源时听到声音的感觉，可能是嗡嗡、嘶嘶、蝉鸣或高低音。它本身是一种症状，不能只靠声音描述判断具体病因。',
 cause:'常见相关因素包括噪声暴露、耳垢或中耳问题、听力变化、某些药物、压力和睡眠不足。单靠聊天不能确定是哪一种，需要结合耳科检查和听力评估。',
 sleep:'夜间、躺下或周围很安静时，外界声音变少，注意力更容易集中到耳鸣上，所以主观上可能更明显。这不等于病情一定加重。',
 sound:'可以尝试很轻的风扇声、雨声或自然环境声，让房间保留一点背景声。音量以不压过耳鸣、不刺耳为准，避免长时间大音量耳机。',
 treatment:'没有一种药物适合所有耳鸣。医生会先排查耳垢、中耳问题和听力变化，再根据情况讨论听力干预、声音治疗或认知行为治疗等方案。',
 hearing:'如果耳鸣持续、单侧、伴听力变化或影响生活，建议预约耳鼻喉科或听力学评估。检查通常会了解耳道、中耳和听力情况。',
 mental:'耳鸣带来的烦躁、焦虑和睡眠受影响是真实的。先把目标放在降低困扰和恢复睡眠，不必强迫自己立刻把声音消除。',
 prognosis:'有些耳鸣会随着诱因改善而减轻，也有人会持续一段时间。它是否会消失不能凭几句话预测，记录变化并完成评估更有帮助。'
}
function normalizeTinnitus(value){
 return String(value||'').toLowerCase().replace(/[，。！？、；：,.!?;:]/g,'').replace(/\s+/g,'').trim()
}
function rememberTinnitus(t){
 if(/左耳|左边|左侧/.test(t))tinnitusMemory.side='左耳'
 else if(/右耳|右边|右侧/.test(t))tinnitusMemory.side='右耳'
 else if(/双耳|两耳|两边|两只耳|双侧/.test(t))tinnitusMemory.side='双耳'
 if(/夜|晚上|夜里|睡前|躺下|躺着|床上|安静/.test(t))tinnitusMemory.when='夜间或安静时'
 else if(/白天|工作时|白天明显/.test(t))tinnitusMemory.when='白天'
 if(/嗡|蜂鸣|蝉鸣|嘶嘶|高频|尖锐/.test(t))tinnitusMemory.sound='嗡鸣或高频声'
 else if(/咚咚|扑通|脉搏|心跳|搏动/.test(t))tinnitusMemory.sound='与脉搏同步的声音'
 if(/睡不着|失眠|睡眠|影响休息/.test(t))tinnitusMemory.impact='已经影响睡眠'
 else if(/焦虑|害怕|烦|崩溃|影响工作|很困扰/.test(t))tinnitusMemory.impact='已经影响情绪或日常'
 if(/突然|刚才|今天开始|一夜之间/.test(t))tinnitusMemory.onset='突然或近期出现'
 else if(/几天|一周|最近/.test(t))tinnitusMemory.onset='最近出现'
 if(/听力下降|听不清|耳闷|耳堵/.test(t))tinnitusMemory.hearing='伴有听力或耳闷变化'
 tinnitusMemory.turns++
}
function tinnitusTopic(t){
 const followup=/^(那|然后|接下来|我该|怎么办|严重吗|会好吗|会不会好|这样呢)/.test(t)
 if(/是什么|什么意思|定义|怎么回事/.test(t))return 'definition'
 if(/睡|夜|躺|床上|安静|晚上/.test(t))return 'sleep'
 if(/原因|为什么|引起|导致|诱因/.test(t))return 'cause'
 if(/治疗|怎么治|能治|药|针灸|手术|改善/.test(t))return 'treatment'
 if(/检查|医院|挂什么科|听力测试|测听力/.test(t))return 'hearing'
 if(/声音|白噪|雨声|风扇|音乐|掩蔽|听什么/.test(t))return 'sound'
 if(/焦虑|害怕|烦躁|崩溃|情绪|困扰/.test(t))return 'mental'
 if(/好|消失|恢复|多久|时间|预后/.test(t))return 'prognosis'
 if(/现在|此刻|怎么做|处理|应对|缓解|怎么办/.test(t))return 'care'
 if(followup)return tinnitusMemory.topic||'care'
 return ''
}
function tinnitusContextLine(){
 const parts=[]
 if(tinnitusMemory.side)parts.push(tinnitusMemory.side)
 if(tinnitusMemory.when)parts.push(tinnitusMemory.when)
 if(tinnitusMemory.onset)parts.push(tinnitusMemory.onset)
 return parts.length?'你刚才提到'+parts.join('、')+'。':''
}
function tinnitusUrgency(t){
 const sudden=/突然.{0,10}(听不清|听不到|听力下降|耳聋)|听力.{0,6}(突然|一下子).{0,6}(下降|没了)|一侧.{0,8}(突然|马上).{0,8}(听不见|听力下降)/.test(t)
 const neuro=/脸.{0,5}(歪|无力|麻)|肢体.{0,5}(无力|麻木)|严重眩晕|走不了路|头部受伤/.test(t)
 const pulse=/随心跳|和心跳一样|脉搏|搏动性|咚咚|扑通/.test(t)
 if(sudden||neuro)return '如果是突然听力下降，或同时出现面部无力、严重眩晕、走路不稳、头部受伤后的耳鸣，请现在就去耳鼻喉科或急诊评估，越早越好。'
 if(pulse)return '如果声音和心跳同步，建议尽快预约耳鼻喉科或相关专科评估。若同时突然听力下降、明显眩晕或神经症状，请直接急诊。'
 return ''
}
function tinnitusReply(input){
 const t=normalizeTinnitus(input)
 rememberTinnitus(t)
 const urgent=tinnitusUrgency(t)
 if(urgent){tinnitusMemory.topic='urgent';return urgent+'我不能在线判断原因，也不会用音乐掩盖需要及时处理的症状。'}
 let topic=tinnitusTopic(t)
 if(!topic&&tinnitusMemory.topic&&/^(那|然后|接下来|我该|怎么办|严重吗|会好吗|会不会好)/.test(t))topic=tinnitusMemory.topic
 if(topic)tinnitusMemory.topic=topic
 const context=tinnitusContextLine()
 if(topic==='definition')return tinnitusKnowledge.definition+' '+(context||'你可以继续告诉我持续多久、单侧还是双侧，以及有没有听力下降，我会按这个线索继续梳理。')
 if(topic==='cause')return tinnitusKnowledge.cause+' '+(context?'结合你说的'+context.slice(4)+'，还需要知道它是突然出现还是逐渐出现，以及是否伴随听力下降。':'如果你愿意，可以告诉我出现多久、哪一侧、是否接触过很大声音。')
 if(topic==='sleep')return context+tinnitusKnowledge.sleep+'今晚可以把很轻的风扇声或雨声放在背景里，保持音量舒适，避免用耳机大声盖住。若单侧持续、伴听力下降或耳闷，请安排耳鼻喉科和听力评估。'
 if(topic==='sound')return tinnitusKnowledge.sound+'你可以先试几分钟，感觉更烦就停下，不要追求把耳鸣完全盖住。'
 if(topic==='treatment')return tinnitusKnowledge.treatment+'如果它已经影响睡眠或工作，可以把影响程度记录下来，带给耳鼻喉科医生。'
 if(topic==='hearing')return tinnitusKnowledge.hearing+'如果是突然听力下降，请按前面的紧急建议处理，不要等预约。'
 if(topic==='mental')return tinnitusKnowledge.mental+'如果连续多晚睡不好，或情绪已经难以承受，也可以同时寻求心理支持。'
 if(topic==='prognosis')return tinnitusKnowledge.prognosis+'先观察并记录强度、时间和触发因素，复诊时这些信息会很有用。'
 if(topic==='care')return context+tinnitusKnowledge.sound+'先把播放音量降到舒适水平，记录耳鸣出现的时间、单侧或双侧、是否伴听力变化。若持续影响生活，就安排评估。'
 return '我可以接着帮你梳理耳鸣。你先告诉我三点中的一两点就好：持续多久、左耳右耳还是双耳、有没有突然听力下降或明显耳闷。'
}
function chat(){
 show('和小牛聊聊','<img id="face" src="'+assetUrl('8.webp')+'" alt="小牛"><p id="response" aria-live="polite">你可以直接问我耳鸣是什么、为什么晚上更明显、需要做什么检查，或描述你现在的情况。</p><form class="row" id="ask"><input type="text" id="msg" aria-label="告诉小牛" placeholder="说给小牛听…" required maxlength="150"><button class="pill blue">发送</button></form><small>本机上下文问答，不保存聊天内容。</small>'+advice)
 $('ask').onsubmit=async e=>{
  e.preventDefault()
  const raw=$('msg').value, t=normalizeTinnitus(raw)
  $('msg').value=''
  if(/换首歌|换歌|选曲/.test(t)){songs();return}
  if(/^(停|暂停|别弹|停止|关掉|太响|太尖|不舒服|难受)/.test(t)){
   home();vol.value=Math.min(+vol.value,12);volume()
   $('response').textContent='琴声已停。先让耳朵安静一会儿。如果你说的是耳鸣本身，我也可以继续帮你梳理。'
   return
  }
  if(/轻一点|小声|调低|小点|小一点/.test(t)){
   vol.value=Math.max(0,+vol.value-6);volume()
   $('response').textContent='网页音量已调到 '+vol.value+'%。耳鸣相关问题也可以继续问我。'
   return
  }
  if(/网页没声|设备没声|网页没有声音|播放没声/.test(t)){
   home();$('response').textContent='已停声。请检查网页是否静音，以及设备的音频输出。耳鸣问题可以继续描述。';return
  }
  home()
  const response=$('response')
  response.textContent='我正在结合刚才的情况整理……'
  rememberTinnitus(raw)
  try{
   response.textContent=await askCowModel(raw)
  }catch{
   response.textContent=tinnitusReply(raw)
  }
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
   if(lead){
    const id=setTimeout(()=>{
     lights.delete(id)
     const k=x.n.midi-60,key=$('k'+(k>=0&&k<=16?k:x.n.midi%12))
     if(key){
      clearTimeout(key.melodyTimer);key.classList.add('melody')
      key.melodyTimer=setTimeout(()=>key.classList.remove('melody'),Math.max(50,length*1000))
     }
     react()
    },Math.max(0,(when-now)*1000))
    lights.add(id)
   }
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

const storySections=[...document.querySelectorAll('.story-reveal')]
if(storySections.length){
 const storyObserver=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('is-inview',entry.isIntersecting)),{threshold:.25})
 storySections.forEach(section=>storyObserver.observe(section))
}
const storyRipple=document.querySelector('.story-ripple-pad')
if(storyRipple){
 const pulse=()=>{storyRipple.classList.remove('is-pulsing');requestAnimationFrame(()=>{storyRipple.classList.add('is-pulsing');setTimeout(()=>storyRipple.classList.remove('is-pulsing'),850)})}
 storyRipple.addEventListener('pointerdown',e=>{e.preventDefault();pulse()})
 storyRipple.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pulse()}})
}

const storyStarField=document.getElementById('storyStarField')
const storyStarNote=document.getElementById('storyStarNote')
if(storyStarField){
 const starPositions=[[8,22],[18,68],[27,38],[36,78],[48,19],[56,58],[67,31],[78,72],[89,24],[14,45],[42,46],[72,82]]
 const found=new Set()
 starPositions.forEach(([left,top],i)=>{
  const star=document.createElement('button');star.type='button';star.className='story-star';star.setAttribute('aria-label','安静星 '+(i+1));star.style.left=left+'%';star.style.top=top+'%'
  star.addEventListener('click',()=>{star.classList.toggle('is-found');star.classList.contains('is-found')?found.add(i):found.delete(i);storyStarNote.textContent=found.size>=3?'三颗安静星已点亮，可以继续向下探索':'已点亮 '+found.size+' 颗安静星，还可以再找几颗'})
  storyStarField.append(star)
 })
}
const storyRingControl=document.getElementById('storyRingControl')
if(storyRingControl){
 let ringValue=.5,ringStart=0,ringMoved=false
 const renderRing=()=>{const minutes=4+Math.round(ringValue*4);storyRingControl.style.setProperty('--ring-progress',ringValue);storyRingControl.querySelector('strong').textContent=String(minutes).padStart(2,'0')+':00';storyRingControl.querySelector('small').textContent=ringMoved?'松开，保留这个节奏':'拖动圆环调节节奏'}
 const setRing=v=>{ringValue=Math.max(0,Math.min(1,v));renderRing()}
 storyRingControl.addEventListener('pointerdown',e=>{e.preventDefault();ringStart=e.clientX;ringMoved=false;storyRingControl.setPointerCapture?.(e.pointerId);storyRingControl.classList.add('is-dragging')})
 storyRingControl.addEventListener('pointermove',e=>{if(!e.buttons)return;const dx=e.clientX-ringStart;if(Math.abs(dx)>4)ringMoved=true;setRing(.5+dx/220)})
 storyRingControl.addEventListener('pointerup',()=>{storyRingControl.classList.remove('is-dragging');renderRing()})
 storyRingControl.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowDown'){e.preventDefault();setRing(ringValue-.1)}if(e.key==='ArrowRight'||e.key==='ArrowUp'){e.preventDefault();setRing(ringValue+.1)}})
 renderRing()
}
const storyWaveform=document.getElementById('storyWaveform')
if(storyWaveform){
 const bars=[...storyWaveform.querySelectorAll('i')]
 const bend=e=>{const r=storyWaveform.getBoundingClientRect(),x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));storyWaveform.classList.add('is-exploring');bars.forEach((bar,i)=>{const d=Math.abs(i/(bars.length-1)-x);bar.style.setProperty('--wave-scale',String(Math.max(.22,1.25-d*2.1)))})}
 storyWaveform.addEventListener('pointermove',bend);storyWaveform.addEventListener('pointerdown',e=>{e.preventDefault();storyWaveform.setPointerCapture?.(e.pointerId);bend(e)});storyWaveform.addEventListener('pointerup',()=>storyWaveform.classList.remove('is-exploring'));storyWaveform.addEventListener('pointerleave',()=>storyWaveform.classList.remove('is-exploring'))
}
const storyMoonControl=document.getElementById('storyMoonControl')
if(storyMoonControl){
 let moonStart=0
 storyMoonControl.addEventListener('pointerdown',e=>{e.preventDefault();moonStart=e.clientX;storyMoonControl.setPointerCapture?.(e.pointerId);storyMoonControl.classList.add('is-exploring')})
 storyMoonControl.addEventListener('pointermove',e=>{if(e.buttons)storyMoonControl.style.setProperty('--moon-shift',Math.max(-28,Math.min(28,e.clientX-moonStart))+'px')})
 storyMoonControl.addEventListener('pointerup',()=>{storyMoonControl.classList.remove('is-exploring');storyMoonControl.classList.toggle('is-glowing')})
 storyMoonControl.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();storyMoonControl.classList.toggle('is-glowing')}})
}
const storyCards=[...document.querySelectorAll('.story-card')]
storyCards.forEach((card,i)=>{card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-expanded','false');const toggle=()=>{const selected=card.classList.toggle('is-selected');card.setAttribute('aria-expanded',String(selected));storyCards.forEach(other=>{if(other!==card){other.classList.remove('is-selected');other.setAttribute('aria-expanded','false')}})};card.addEventListener('click',toggle);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}})})
if(storyRipple){
 const createRipple=e=>{const r=storyRipple.getBoundingClientRect(),wave=document.createElement('i');wave.className='story-ripple-wave';wave.style.left=(e.clientX-r.left)+'px';wave.style.top=(e.clientY-r.top)+'px';storyRipple.append(wave);setTimeout(()=>wave.remove(),950)}
 let lastRipple=0
 storyRipple.addEventListener('pointerdown',e=>{storyRipple.setPointerCapture?.(e.pointerId);createRipple(e)})
 storyRipple.addEventListener('pointermove',e=>{if(e.buttons&&performance.now()-lastRipple>75){lastRipple=performance.now();createRipple(e)}})
}


const discoveryProgress=document.getElementById('storyDiscovery')
if(discoveryProgress){
 const discoveryLabels={stars:'三颗星点',ring:'圆环节奏',ripple:'舒缓波纹',wave:'波形塑形',moon:'月亮微光',card:'睡前卡片',end:'夜路彩蛋'}
 const discoveryOrder=['stars','ring','ripple','wave','moon','card','end']
 const discoveryState=Object.fromEntries(discoveryOrder.map(key=>[key,false]))
 const discoveryCount=document.getElementById('storyProgressCount')
 const discoveryFill=document.getElementById('storyProgressFill')
 const discoveryHint=document.getElementById('storyProgressHint')
 const discoveryItems=[...discoveryProgress.querySelectorAll('[data-discovery]')]
 let discoveryEggShown=false
 const updateDiscovery=()=>{
  const complete=discoveryOrder.filter(key=>discoveryState[key]).length
  if(discoveryCount)discoveryCount.textContent=complete
  if(discoveryFill)discoveryFill.style.width=(complete/discoveryOrder.length*100)+'%'
  discoveryProgress.querySelector('.story-progress-track')?.setAttribute('aria-valuenow',String(complete))
  discoveryItems.forEach(item=>item.classList.toggle('is-done',!!discoveryState[item.dataset.discovery]))
  const remaining=discoveryOrder.filter(key=>!discoveryState[key]).map(key=>discoveryLabels[key])
  if(discoveryHint)discoveryHint.textContent=remaining.length?'还可以发现：'+remaining.join(' · '):'全部线索都亮了，夜航灯正在为你保留一小段安静。'
 }
 const showDiscoveryEgg=()=>{
  if(discoveryEggShown||document.querySelector('.story-easter-egg'))return
  discoveryEggShown=true
  const previousOverflow=document.documentElement.style.overflow
  const overlay=document.createElement('div')
  overlay.className='story-easter-egg'
  overlay.innerHTML='<div class="story-easter-card" role="dialog" aria-modal="true" aria-labelledby="storyEggTitle"><div class="story-easter-mark" aria-hidden="true"></div><small class="story-easter-kicker">A LITTLE NIGHT SECRET</small><h2 id="storyEggTitle">夜航灯亮了</h2><p>你已经把这段夜路的线索都找到了。今晚不用再追着耳鸣跑，先把这一点安静留给自己。</p><button class="story-easter-close" type="button">收下这份晚安</button></div>'
  document.body.append(overlay)
  document.documentElement.style.overflow='hidden'
  const closeEgg=()=>{if(!overlay.isConnected)return;overlay.classList.remove('is-visible');document.documentElement.style.overflow=previousOverflow;document.removeEventListener('keydown',onEggKey);setTimeout(()=>overlay.remove(),420)}
  const onEggKey=e=>{if(e.key==='Escape')closeEgg()}
  overlay.querySelector('.story-easter-close')?.addEventListener('click',closeEgg)
  overlay.addEventListener('click',e=>{if(e.target===overlay)closeEgg()})
  document.addEventListener('keydown',onEggKey)
  requestAnimationFrame(()=>{overlay.classList.add('is-visible');overlay.querySelector('.story-easter-close')?.focus()})
 }
 const markDiscovery=key=>{
  if(!discoveryState[key]){discoveryState[key]=true;updateDiscovery();if(discoveryOrder.every(item=>discoveryState[item]))showDiscoveryEgg()}
 }
 const discoveryStarField=document.getElementById('storyStarField')
 discoveryStarField?.addEventListener('click',()=>{if(discoveryStarField.querySelectorAll('.story-star.is-found').length>=3)markDiscovery('stars')})
 const discoveryRingControl=document.getElementById('storyRingControl')
 discoveryRingControl?.addEventListener('pointerdown',()=>markDiscovery('ring'),{passive:true})
 discoveryRingControl?.addEventListener('keydown',e=>{if(/^Arrow/.test(e.key))markDiscovery('ring')})
 const discoveryRipplePad=document.querySelector('.story-ripple-pad')
 discoveryRipplePad?.addEventListener('pointerdown',()=>markDiscovery('ripple'),{passive:true})
 discoveryRipplePad?.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')markDiscovery('ripple')})
 const discoveryWaveform=document.getElementById('storyWaveform')
 discoveryWaveform?.addEventListener('pointerdown',()=>markDiscovery('wave'),{passive:true})
 discoveryWaveform?.addEventListener('pointermove',e=>{if(e.buttons)markDiscovery('wave')},{passive:true})
 const discoveryMoonControl=document.getElementById('storyMoonControl')
 discoveryMoonControl?.addEventListener('pointerup',()=>markDiscovery('moon'),{passive:true})
 discoveryMoonControl?.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')markDiscovery('moon')})
 const discoveryCards=[...document.querySelectorAll('.story-card')]
 discoveryCards.forEach(card=>card.addEventListener('click',()=>markDiscovery('card'),{passive:true}))
 const discoveryEnd=document.querySelector('.story-end')
 if(discoveryEnd){
  const endObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){markDiscovery('end');endObserver.disconnect()}}),{threshold:.5})
  endObserver.observe(discoveryEnd)
 }
 updateDiscovery()
}


function soundView(){
 show('听一听','<section class="route-scene route-scene-listen"><div class="route-orb route-orb-one"></div><div class="route-orb route-orb-two"></div><div class="route-copy"><small>LISTEN WITH THE COW</small><h3>把耳朵交给一段会呼吸的声音</h3><p>向下滑动、轻轻拖动，进入一段没有琴键的睡前陪伴。</p><button class="pill blue route-action" onclick="modal.close();document.getElementById(\'storyJourney\').scrollIntoView({behavior:&quot;smooth&quot;})">进入睡前陪伴</button></div></section>')
}
const modalGesture={startY:0}
modal.addEventListener('pointerdown',e=>{modalGesture.startY=e.clientY})
modal.addEventListener('pointerup',e=>{const dy=e.clientY-modalGesture.startY;if(Math.abs(dy)<54)return;if(dy<0)modal.scrollBy({top:Math.min(innerHeight*.72,560),behavior:'smooth'});else if(modal.scrollTop<18)modal.close()})
requestAnimationFrame(()=>{document.body.classList.add('app-entered')})


const trackGeometrySets=[
 [{type:'circle',left:12,bottom:18,size:46,color:'#f8e5a2',tone:0},{type:'ring',left:27,bottom:34,size:62,color:'#e7c96d',tone:4},{type:'diamond',left:42,bottom:12,size:52,color:'#f5b4c4',tone:7},{type:'circle',left:59,bottom:28,size:38,color:'#f8e5a2',tone:11},{type:'triangle',left:74,bottom:14,size:66,color:'#d9dffc',tone:14}],
 [{type:'triangle',left:10,bottom:14,size:54,color:'#f5b4c4',tone:0},{type:'square',left:25,bottom:38,size:44,color:'#d9dffc',tone:3},{type:'triangle',left:42,bottom:22,size:72,color:'#e7c96d',tone:7},{type:'square',left:62,bottom:12,size:52,color:'#f5b4c4',tone:10},{type:'triangle',left:80,bottom:34,size:40,color:'#d9dffc',tone:14}],
 [{type:'ring',left:14,bottom:25,size:72,color:'#d9dffc',tone:0},{type:'circle',left:31,bottom:10,size:36,color:'#e7c96d',tone:5},{type:'ring',left:48,bottom:36,size:52,color:'#f5b4c4',tone:9},{type:'circle',left:66,bottom:16,size:64,color:'#d9dffc',tone:12},{type:'ring',left:84,bottom:28,size:38,color:'#e7c96d',tone:16}],
 [{type:'diamond',left:11,bottom:15,size:58,color:'#e7c96d',tone:0},{type:'circle',left:29,bottom:30,size:42,color:'#f5b4c4',tone:4},{type:'diamond',left:46,bottom:10,size:76,color:'#d9dffc',tone:7},{type:'circle',left:66,bottom:38,size:48,color:'#e7c96d',tone:11},{type:'diamond',left:84,bottom:18,size:44,color:'#f5b4c4',tone:14}]
]
const trackPlayground=document.getElementById('trackPlayground')
let trackShapeCooldown=new WeakMap()
function collisionTone(shape){
 if(!ctx||!bus)return
 const t=ctx.currentTime,osc=ctx.createOscillator(),gain=ctx.createGain()
 osc.type='sine';osc.frequency.setValueAtTime(220*Math.pow(2,(+(shape.dataset.tone||0)-12)/12),t)
 gain.gain.setValueAtTime(.012,t);gain.gain.exponentialRampToValueAtTime(.0001,t+.16)
 osc.connect(gain).connect(bus);osc.start(t);osc.stop(t+.18)
 shape.classList.remove('hit');requestAnimationFrame(()=>shape.classList.add('hit'));setTimeout(()=>shape.classList.remove('hit'),380)
 if(navigator.vibrate)navigator.vibrate(8)
}
function renderTrackPlayground(){
 if(!trackPlayground)return
 trackPlayground.innerHTML=''
 const set=activeMidi?trackGeometrySets[3]:trackGeometrySets[(song%trackGeometrySets.length+trackGeometrySets.length)%trackGeometrySets.length]
 trackPlayground.dataset.motion=String(activeMidi?3:song%4)
 trackPlayground.dataset.trackLabel=activeMidi?'MIDI · 几何回响':(tunes[song]?.[0]||'小牛的声音')
 set.forEach((item,index)=>{
  const shape=document.createElement('span')
  shape.className='track-shape '+item.type
  shape.dataset.tone=String(item.tone)
  shape.style.setProperty('--shape-left',item.left+'%')
  shape.style.setProperty('--shape-bottom',item.bottom+'px')
  shape.style.setProperty('--shape-size',item.size+'px')
  shape.style.setProperty('--shape-color',item.color)
  shape.style.setProperty('--shape-rotate',(index*11-14)+'deg')
  trackPlayground.append(shape)
 })
}
if(trackPlayground){
 const hitTest=e=>{
  if(!document.body.classList.contains('playing'))return
  const pointX=e.clientX,pointY=e.clientY
  trackPlayground.querySelectorAll('.track-shape').forEach(shape=>{
   const rect=shape.getBoundingClientRect(),cx=rect.left+rect.width/2,cy=rect.top+rect.height/2
   const distance=Math.hypot(pointX-cx,pointY-cy),threshold=Math.max(rect.width,rect.height)*.62
   if(distance<threshold){
    const now=performance.now(),last=trackShapeCooldown.get(shape)||0
    if(now-last>260){trackShapeCooldown.set(shape,now);collisionTone(shape)}
   }
  })
 }
 trackPlayground.addEventListener('pointermove',hitTest,{passive:true})
 trackPlayground.addEventListener('pointerdown',hitTest,{passive:true})
}


const freshHome=document.getElementById('freshHome')
if(freshHome){
 freshHome.addEventListener('pointermove',e=>{const x=(e.clientX/innerWidth-.5)*18,y=(e.clientY/innerHeight-.5)*18;freshHome.style.setProperty('--fresh-x',x+'px');freshHome.style.setProperty('--fresh-y',y+'px')},{passive:true})
 freshHome.addEventListener('wheel',e=>{freshHome.classList.toggle('wheel-forward',e.deltaY>0)},{passive:true})
 const freshScenes=[...freshHome.querySelectorAll('.fresh-scene')]
 const freshObserver=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('is-seen',entry.isIntersecting)),{threshold:.32})
 freshScenes.forEach(scene=>freshObserver.observe(scene))
}


if(freshHome){
 const freshActions={sound:soundView,songs:songs,records:records,chat:chat,research:openResearchCanvas,card:openTinnitusCard}
 freshHome.querySelectorAll('[data-fresh-action]').forEach(button=>button.addEventListener('click',e=>{e.preventDefault();freshActions[button.dataset.freshAction]?.()}))
}


function openResearchCanvas(){
 show('研究背景',`<section class="research-stage" id="researchStage" aria-label="耳鸣研究背景画布">
  <canvas id="researchCanvas"></canvas>
  <div class="research-hud"><span>拖动移动 · 滚轮缩放 · 手机上滑动</span><strong id="researchZoom">100%</strong></div>
  <div class="research-world" id="researchWorld">
   <button class="research-node research-node-center" data-research-key="tinnitus"><small>CORE</small><strong>耳鸣</strong><span>一种感知</span></button>
   <button class="research-node research-node-hearing" data-research-key="hearing"><small>HEARING</small><strong>听力变化</strong><span>耳科与听力评估</span></button>
   <button class="research-node research-node-attention" data-research-key="attention"><small>ATTENTION</small><strong>注意力</strong><span>安静时更容易被听见</span></button>
   <button class="research-node research-node-stress" data-research-key="stress"><small>STRESS</small><strong>压力与焦虑</strong><span>会放大困扰感</span></button>
   <button class="research-node research-node-sleep" data-research-key="sleep"><small>SLEEP</small><strong>睡眠</strong><span>先恢复一点掌控感</span></button>
   <button class="research-node research-node-sound" data-research-key="sound"><small>SOUND</small><strong>声音陪伴</strong><span>舒适背景声与节奏</span></button>
  </div>
  <div class="research-caption" id="researchCaption">拖动节点之间的空间，点开任意词条继续探索。</div>
  <button class="research-reset" id="researchReset" type="button">重置视图</button>
 </section>`)
}
function initResearchCanvas(){
 const stage=document.getElementById('researchStage'),canvas=document.getElementById('researchCanvas'),world=document.getElementById('researchWorld')
 if(!stage||!canvas||!world)return
 const ctx=canvas.getContext('2d'),zoomLabel=document.getElementById('researchZoom'),caption=document.getElementById('researchCaption')
 let scale=window.matchMedia('(max-width:800px)').matches?.78:1,x=0,y=0,dragging=false,moved=false,lastX=0,lastY=0
 const starSeed=Array.from({length:72},(_,i)=>({x:(i*83)%1000/1000,y:(i*47)%700/700,r:i%3===0?1.7:1}))
 const resize=()=>{const dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=stage.clientWidth*dpr;canvas.height=stage.clientHeight*dpr;canvas.style.width=stage.clientWidth+'px';canvas.style.height=stage.clientHeight+'px';ctx.setTransform(dpr,0,0,dpr,0,0);draw()}
 const draw=()=>{
  const w=stage.clientWidth,h=stage.clientHeight;ctx.clearRect(0,0,w,h)
  const glow=ctx.createRadialGradient(w*.5,h*.45,10,w*.5,h*.45,Math.max(w,h)*.7);glow.addColorStop(0,'rgba(244,217,145,.12)');glow.addColorStop(1,'rgba(17,23,57,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h)
  starSeed.forEach((star,i)=>{ctx.fillStyle=i%5===0?'rgba(247,241,214,.9)':'rgba(247,241,214,.42)';ctx.beginPath();ctx.arc(star.x*w,star.y*h,star.r,0,Math.PI*2);ctx.fill()})
  ctx.strokeStyle='rgba(247,241,214,.22)';ctx.lineWidth=1
  for(let row=0;row<4;row++){ctx.beginPath();for(let px=0;px<=w;px+=8){const py=h*.78+row*10+Math.sin(px*.012+row)*10;if(px===0)ctx.moveTo(px,py);else ctx.lineTo(px,py)}ctx.stroke()}
 }
 const apply=()=>{world.style.transform='translate3d(calc(-50% + '+x+'px),calc(-50% + '+y+'px),0) scale('+scale+')';if(zoomLabel)zoomLabel.textContent=Math.round(scale*100)+'%'}
 const setScale=value=>{scale=Math.max(.68,Math.min(1.65,value));apply()}
 stage.addEventListener('wheel',e=>{e.preventDefault();setScale(scale+(e.deltaY<0?.08:-.08))},{passive:false})
 stage.addEventListener('pointerdown',e=>{if(e.target.closest('.research-node'))return;dragging=true;moved=false;lastX=e.clientX;lastY=e.clientY;stage.setPointerCapture?.(e.pointerId)})
 stage.addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;if(Math.abs(dx)+Math.abs(dy)>3)moved=true;x+=dx;y+=dy;lastX=e.clientX;lastY=e.clientY;apply()})
 stage.addEventListener('pointerup',e=>{dragging=false;stage.releasePointerCapture?.(e.pointerId)})
 stage.addEventListener('pointercancel',()=>{dragging=false})
 document.getElementById('researchReset')?.addEventListener('click',()=>{x=0;y=0;scale=1;apply()})
 const copy={tinnitus:'耳鸣是感知层面的声音体验，需要把感受、听力和生活影响放在一起看。',hearing:'听力变化、耳闷或单侧持续时，耳鼻喉科和听力评估更重要。',attention:'周围安静时，注意力更容易聚焦到耳鸣，并不代表一定变严重。',stress:'压力会让声音更难被忽略，先降低困扰感，比追求立刻消失更实际。',sleep:'睡眠是恢复的一部分，舒适的背景声和固定的睡前节奏都可以尝试。',sound:'声音陪伴以舒适为准，不追求完全盖住耳鸣，也不使用刺耳的大音量。'}
 document.querySelectorAll('.research-node').forEach(node=>node.addEventListener('click',()=>{document.querySelectorAll('.research-node').forEach(item=>item.classList.remove('is-active'));node.classList.add('is-active');if(caption)caption.textContent=copy[node.dataset.researchKey]||'继续沿着这条线索探索。'}))
 window.addEventListener('resize',resize,{once:true});resize();apply()
}
function openTinnitusCard(){
 show('耳鸣名片',`<section class="card-flow" id="cardFlow" data-step="1" aria-label="耳鸣名片生成流程">
  <div class="card-progress"><span data-card-progress="1" class="is-active">01 声音</span><span data-card-progress="2">02 情况</span><span data-card-progress="3">03 生成</span></div>
  <div class="card-step" data-card-step="1"><small>先选一个最接近的描述</small><h3>你听见的声音像什么？</h3><div class="card-choices"><button class="card-choice" data-card-sound="嗡鸣声"><strong>嗡鸣</strong><span>持续、低沉的声音</span></button><button class="card-choice" data-card-sound="嘶嘶声"><strong>嘶嘶</strong><span>像气流或电流</span></button><button class="card-choice" data-card-sound="蝉鸣声"><strong>蝉鸣</strong><span>细而连续的高频</span></button><button class="card-choice" data-card-sound="搏动声"><strong>搏动</strong><span>像心跳一样有节奏</span></button></div></div>
  <div class="card-step" data-card-step="2" hidden><small>用两项信息留下今天的轮廓</small><h3>它现在怎样陪着你？</h3><div class="card-question"><span>位置</span><div class="card-inline"><button class="card-chip" data-card-side="左耳">左耳</button><button class="card-chip" data-card-side="右耳">右耳</button><button class="card-chip is-selected" data-card-side="双耳">双耳</button></div></div><div class="card-question"><span>困扰程度</span><div class="card-inline"><button class="card-chip" data-card-impact="轻微">轻微</button><button class="card-chip is-selected" data-card-impact="有些困扰">有些困扰</button><button class="card-chip" data-card-impact="很困扰">很困扰</button></div></div></div>
  <div class="card-step" data-card-step="3" hidden><small>一张只属于今天的声音名片</small><h3>准备好了吗？</h3><div class="tinnitus-card-preview" id="tinnitusCardPreview"><span class="card-preview-mark">耳</span><small>MY TINNITUS NOTE</small><strong id="cardPreviewSound">嗡鸣声</strong><p id="cardPreviewMeta">双耳 · 有些困扰</p><em id="cardPreviewNote">今天，我先把它记录下来。</em><button class="card-copy" id="cardCopy" type="button">复制名片文字</button></div><div class="card-generated-note" id="cardGeneratedNote" role="status"></div></div>
  <div class="card-actions"><button class="card-back" id="cardBack" type="button">返回</button><button class="card-next" id="cardNext" type="button">下一步 <span>→</span></button><button class="card-generate" id="cardGenerate" type="button" hidden>生成名片</button></div>
 </section>`)
}
function initTinnitusCard(){
 const flow=document.getElementById('cardFlow');if(!flow)return
 let step=1,swipeStart=0,cardState={sound:'嗡鸣声',side:'双耳',impact:'有些困扰'}
 const panels=[...flow.querySelectorAll('[data-card-step]')],progress=[...flow.querySelectorAll('[data-card-progress]')],next=document.getElementById('cardNext'),back=document.getElementById('cardBack'),generate=document.getElementById('cardGenerate'),previewSound=document.getElementById('cardPreviewSound'),previewMeta=document.getElementById('cardPreviewMeta'),generated=document.getElementById('cardGeneratedNote'),preview=document.getElementById('tinnitusCardPreview')
 const render=()=>{flow.dataset.step=String(step);panels.forEach(panel=>panel.hidden=panel.dataset.cardStep!==String(step));progress.forEach(item=>item.classList.toggle('is-active',item.dataset.cardProgress===String(step)));if(next)next.hidden=step===3;if(generate)generate.hidden=step!==3;if(back)back.disabled=step===1;if(previewSound)previewSound.textContent=cardState.sound;if(previewMeta)previewMeta.textContent=cardState.side+' · '+cardState.impact}
 const go=nextStep=>{step=Math.max(1,Math.min(3,nextStep));render()}
 flow.querySelectorAll('[data-card-sound]').forEach(button=>button.addEventListener('click',()=>{flow.querySelectorAll('[data-card-sound]').forEach(item=>item.classList.remove('is-selected'));button.classList.add('is-selected');cardState.sound=button.dataset.cardSound}))
 flow.querySelectorAll('[data-card-side]').forEach(button=>button.addEventListener('click',()=>{flow.querySelectorAll('[data-card-side]').forEach(item=>item.classList.remove('is-selected'));button.classList.add('is-selected');cardState.side=button.dataset.cardSide;render()}))
 flow.querySelectorAll('[data-card-impact]').forEach(button=>button.addEventListener('click',()=>{flow.querySelectorAll('[data-card-impact]').forEach(item=>item.classList.remove('is-selected'));button.classList.add('is-selected');cardState.impact=button.dataset.cardImpact;render()}))
 next?.addEventListener('click',()=>go(step+1));back?.addEventListener('click',()=>go(step-1))
 generate?.addEventListener('click',()=>{preview?.classList.add('is-generated');if(generated)generated.textContent='名片已生成，可以复制这段文字留给自己或带去复诊。';if(generate)generate.textContent='已生成'})
 document.getElementById('cardCopy')?.addEventListener('click',async()=>{const text='我的耳鸣名片｜'+cardState.sound+'｜'+cardState.side+'｜'+cardState.impact;try{await navigator.clipboard?.writeText(text);if(generated)generated.textContent='已复制名片文字。'}catch{if(generated)generated.textContent=text}})
 flow.addEventListener('pointerdown',e=>{swipeStart=e.clientX})
 flow.addEventListener('pointerup',e=>{const dx=e.clientX-swipeStart;if(Math.abs(dx)>55)go(step+(dx<0?1:-1))})
 flow.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>24){e.preventDefault();go(step+(e.deltaY>0?1:-1))}},{passive:false})
 render()
}
