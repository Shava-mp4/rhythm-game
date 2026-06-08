import crabNote from "./notes/crabWaterNote.js"

let noteArray = []

let cnv = document.getElementById("myCanvas");
let ctx = cnv.getContext("2d");

let Instance = new GameInstance().RunGame();
let playBtn = document.getElementById("play")
playBtn.addEventListener("click", Instance)

class BaseNote {
    constructor(x, noteObj, timing) {
        this.x = x
        this.y = -20
        this.colour = "rgb(87, 150, 102)"
        this.timing = timing
        this.width = 80
        this.height = 5
        this.note = noteObj
    }

    checkInfo() {
        if (this.note.type == "d") {
            this.x = 70
        } else if (this.note.type == "f") {
            this.x = 240
        } else if (this.note.type == "j") {
            this.x = 410
        } else if (this.note.type == "k") {
            this.x = 580
        }
    }

    drawSingleNote() {
        this.checkInfo()
        ctx.fillStyle = this.colour
        for (type of this.note.type) {
            newNote = ctx.fillRect(this.x, this.y, this.width, this.height)
        }
        
    }
}

class HoldNote extends BaseNote {
    constructor(y, timing, duration) {
        super(BaseNote)
        this.x = x
        this.y = y
        this.colour = "rgb(87, 150, 102)"
        this.timing = timing
        this.duration = duration
    }

    drawHoldNote() {
        this.height = (this.duration * GameInstance.noteSpeedPxPerSec)
        this.holdNoteY = this.y - noteHeight
        this.checkInfo()
        ctx.fillStyle = this.colour

    }
}

class Player {
    constructor() {
        this.score = 0
        this.combo = 0
        this.highestCombo = 0

        //Control
        this.dPressed = false;
        this.fPressed = false;
        this.jPressed = false;
        this.kPressed = false;
        this.isUserHolding = false
    }

    checkInput() {
        this.keydownHandler = (event) => {
            if (event.code == "KeyD") {
                this.dPressed = true;
                this.isUserHolding = true
                ctx.fillRect(70, 0, 150, 650)
                Player.calculateScore()
                
            }     

            if (event.code == "KeyF") {
                this.fPressed = true;
                this.isUserHolding = true
                ctx.fillRect(240, 0, 150, 650)
            }

            if (event.code == "KeyJ") {
                this.jPressed = true;
                this.isUserHolding = true
                ctx.fillRect(410, 0, 150, 650)
            }

            if (event.code == "KeyK") {
                this.kPressed = true;
                this.isUserHolding = true
                ctx.fillRect(580, 0, 150, 650)
            }
        }

        this.keyupHandler = (event) => {
            if (event.code == "KeyD") {
                this.dPressed = false;
                this.isUserHolding = false
            }
    
            if (event.code == "KeyF") {
                this.fPressed = false;
                this.isUserHolding = false
            }
    
            if (event.code == "KeyJ") {
                this.jPressed = false;
                this.isUserHolding = false
            }
    
            if (event.code == "KeyK") {
                this.kPressed = false;
                this.isUserHolding = false
            }
        }
    }

    newComboScore() {
        document.getElementById("combo").innerHTML = "Combo: " + this.combo;
        this.combo += 1;
        if (this.combo > this.highestCombo) {
            this.highestCombo = this.combo
        }
    }

    calculateScore() {
        if (note.holdNote == false) {
           if (note.y <= 542 && note.y >= 538) {
                noteQuality = "Perfect";
                this.score += 10;
                
                this.newComboScore()
                return noteQuality
            } else if (note.y <= 546 && note.y >= 534) {
                noteQuality = "Great";
                this.score += 5;
                this.newComboScore()
                return noteQuality
            } else if (note.y <= 548 && note.y >= 532) {
                noteQuality = "Good";
                this.score += 2;
                this.newComboScore()
                return noteQuality
            } else if (note.y >= 548 && note.y <= 554) {
                noteQuality = "Okay";
                this.score += 1;
                this.newComboScore()
                return noteQuality
            } else if (note.y > 554 ) {
                noteQuality = "Miss"
                this.combo = 0
                return noteQuality
            }
            document.getElementById("score").innerHTML = "Score: " + this.score;
                
        } 

        if (note.holdNote == true) {
            if (note.y <= 540 + 2 && note.y >= 540 - 2) {
                noteQuality = "Perfect";
                this.score += (10 * note.height);
                this.newComboScore()
                return noteQuality
            } else if (note.y <= 540 + 6 && note.y >= 540 - 6) {
                noteQuality = "Great";
                this.score += (5  * note.height);
                this.newComboScore()
                return noteQuality
            } else if (note.y <= 540 + 8 && note.y >= 540 - 8) {
                noteQuality = "Good";
                this.score += (2  * note.height);
                this.newComboScore()
                return noteQuality
            }  else if (note.y >= 540 + 10 && note.y <= 540 - 10) {
                noteQuality = "Okay";
                this.score += 1;
                this.newComboScore()
                return noteQuality
            } else if (note.y > 550 ) {
                noteQuality = "Miss"
                this.combo = 0
                return noteQuality
            }
                 
         }
         document.getElementById("score").innerHTML = "Score: " + this.score;
    
    }
        
}

class GameInstance {
    constructor(songLength, songName, songArtist, songTrack) {
        this.cnv = document.getElementById("myCanvas");
        this.ctx = cnv.getContext("2d");

        this.player = new Player
        this.player.sync.start(0)

        this.currentAudioTime = 0

        this.endTime = songLength
        this.lastTime = null
        this.lastIdx = null
        this.intervalPlay = null

        this.songName = songName
        this.songArtist = songArtist
        this.songTrack = songTrack

        this.checkHitLineY = 0;
        this.noteSpeedPxPerSec = 0

        this.vm = {
            noteSpeed : 10,
            playBackSpeed : 1
        }
        

        
        this.updateCurrentTime()
    }

    
    getInformation() {
        this.songId = document.getElementById("song_select").value 
        if (this.songId == "song_one") {
            this.songName = "in the sea"
            this.songArtist = "kenuske ushio"
        }

        if (this.songId == "song_two") {
            this.songName = "Crab and Tap Water"
            this.songArtist = "THORNAPPLE"
        }
    }

    fillInformation () {
        document.getElementById("song-info").innerHTML = `${this.songName} by ${this.songArtist}`
        
        if (this.songName == "in the sea") {
            this.player = Audio.loadSong("./audioTracks/in_the_sea_kensuke_ushio");
        } else if (this.songName == "Crab and Tap Water") {
            this.player = Audio.loadSong("./audioTracks/Crab_and_Tap_Water_THORNAPPLE")
            for (note of crabNote) {
                newNote = note
                newNote.timing = note.timing - 24
                newNote.duration = note.duration - 24
                if (note.duration > 1) {
                    newNote.duration = note.duration - note.timing
                }
                noteArray.push(newNote)
            }
        }
        this.noteObjects = noteArray
    }

    drawNotes() {
        for (notes in this.noteObjects) {
            if (notes.duration == 1) {
                BaseNote.drawSingleNote()
            } else {
                HoldNote.drawHoldNote(note.duration)
            }

            this.reposition()
            this.repositionNotes()
        } 
        
    }

    async reposition() {
        this.noteSpeedPxPerSec = 380 * this.vm.noteSpeed * this.vm.playBackSpeed;
        this.noteDelay = (this.checkHitLineY / this.noteSpeedPxPerSec) * this.vm.playBackSpeed
        await this.updateCurrentTime();
        this.repositionNotes();
    }

    async repositionNotes() {
        note.y = hitLineY - (note.time - currentAudioTime) * this.noteSpeedPxPerSec
        let noteQuality = Player.calculateScore()
        document.getElementById("note-quality").innerHTML = noteQuality
        if (note.y > 640) {
            noteArray.shift()
        }
    }

    async updateCurrentTime() {
        this.currentAudioTime = Audio.getCurrentTime()

    }

    RunGame() {
        this.getInformation()
        window.location.href = "play.html"
        this.fillInformation()
        requestAnimationFrame(this.draw); 

        draw(); {
            track = new Track
            track.draw
            Player.checkInput()


        }
        }
            
        

        // window.location.href = "endscreen.html"
    
}

class Track {
    constructor(vm, x, width) {
        this.vm = vm
        this.game = game
        this.x = x
        this.width = width
        this.noteArray = []

        this.destroy = false
    }

    draw() {
        //Draw background
        ctx.fillStyle = "black";
        ctx.fillRect(0,0, cnv.width, cnv.height);
        
        //Lanes
        ctx.fillStyle = "rgb(27, 27, 27)"
        ctx.fillRect(70, 0, 150, 650)
        ctx.fillRect(240, 0, 150, 650)
        ctx.fillRect(410, 0, 150, 650)
        ctx.fillRect(580, 0, 150, 650)
    
        // player control
        ctx.fillStyle = "rgb(44, 44, 44)"

        //Hit bar
        ctx.strokeStyle = "rgb(211, 211, 211)"
        ctx.lineWidth = 10
        ctx.moveTo(0, 540);
        ctx.lineTo(1000, 540);
        ctx.stroke();

        this.drawNotes()
        this.checkInput()
    
        requestAnimationFrame(this.draw());
    }
}


class Audio {
    constructor() {
        this.audioData = {
            audioCtx: null,
            analyser: null,
            bufferLength: null,
            dataArray: null
        };
        this.maxVolume = 0.8;
        this.player = null;
        this.muteBackground = false;
    }

    async loadSong(
        songSrc, 
        asBackground,
        loadedCallBack,
        finishedCallBack,
        errorCallBack
    ) {
        this.player?.unload()
        this.asBackground = asBackground

        this.player = new Howl({
            volume: this.muteBackground && asBackground ? 0 : this.maxVolume,
            src: [songSrc],
            loop: asBackground,
        });

        //Analyser node
        let analyser = Howler.ctx.createAnalyser()
        //Connect to masergrain
        Howler.masterGain.connect(analyser);
        analyser.fftSize = 256;

        this.audioData.bufferLength = analyser.frequencyBinCount;
        this.audioData.dataArray = new Uint8Array(this.audioData.bufferLength);
        this.audioData.analyser = analyser
        this.audioData.audioCtx = Howler.ctx;

        if (asBackground) this.player.play();

        this.player.on("load", () => {
            if (loadedCallBack) loadedCallBack();
        })

        this.player.on("end", () => {
            if (finishedCallBack) finishedCallBack();
            if (asBackground) this.playBgm(this.player._src)
        })
            
        this.player.on("loaderror", () => {
            if (errorCallBack) errorCallBack()
        })
    }

    pause() {
        this.player?.pause();
    }

    play() {
        this.player?.pause();
        this.player?.play();
    }

    getCurrentTime() {
        return this.player ? this.player.seek() : 0;
    }

    getDuration() {
        return this.player?.duration();
    }

    setRate(rate) {
        this.player?.rate(rate);
    }
}

// import seaNote from "./notes/seaNote.json" with { type : "json" };
// import crabNote from "./notes/crabWaterNote.json" with { type : "json" };
// for (note of crabNote) {
//     note.timing - 24
//     note.duration - 24
// }

// let cnv = document.getElementById("myCanvas");
// let ctx = cnv.getContext("2d");

// document.addEventListener("keydown", Track.checkInput().keydownHandler());
// document.addEventListener("keyup", Track.checkInput().keyupHandler());

// let Instance = new GameInstance().RunGame();
// let playBtn = document.getElementById("play")
// playBtn.addEventListener("click", Instance)

// class BaseNote {
//     constructor(x, noteObj, timing) {
//         this.x = x
//         this.y = -20
//         this.colour = "rgb(87, 150, 102)"
//         this.timing = timing
//         this.width = 80
//         this.height = 5
//         this.note = noteObj
//     }

//     checkInfo() {
//         if (note.type == "d") {
//             this.x = 70
//         } else if (note.type == "f") {
//             this.x = 240
//         } else if (note.type == "j") {
//             this.x = 410
//         } else if (note.type == "k") {
//             this.x = 580
//         }
//     }

//     drawSingleNote() {
//         this.checkInfo()
//         ctx.fillStyle = this.colour
//         newNote = ctx.fillRect(this.x, this.y, this.width, this.height)
//     }
// }

// class HoldNote {
//     constructor(y, timing, duration) {
//         super(BaseNote)
//         this.x = x
//         this.y = y
//         this.colour = "rgb(87, 150, 102)"
//         this.timing = timing
//         this.duration = duration
//     }

//     drawHoldNote() {
//         this.height = (this.duration * GameInstance.noteSpeedPxPerSec)
//         this.holdNoteY = this.y - noteHeight
//         this.checkInfo()
//         ctx.fillStyle = this.colour

//     }
// }

// class Player {
//     constructor() {
//         this.score = 0
//         this.combo = 0
//         this.highestCombo = 0
//     }

//     newComboScore() {
//         this.combo += 1;
//         if (this.combo > this.highestCombo) {
//             this.highestCombo = this.combo
//         }
//     }

//     calculateScore() {
//         if (note.holdNote == false) {
//            if (note.y <= 542 && note.y >= 538) {
//                 noteQuality = "Perfect";
//                 this.score += 10;
//                 this.newComboScore()
//             } else if (note.y <= 546 && note.y >= 534) {
//                 noteQuality = "Great";
//                 this.score += 5;
//                 this.newComboScore()
//             } else if (note.y <= 548 && note.y >= 532) {
//                 noteQuality = "Good";
//                 this.score += 2;
//                 this.newComboScore()
//             } else if (note.y >= 548 && note.y <= 554) {
//                 noteQuality = "Okay";
//                 this.score += 1;
//                 this.newComboScore()
//             } else if (note.y > 554 ) {
//                 noteQuality = "Miss"
//                 this.combo = 0
//             }
                
//         } 

//         if (note.holdNote == true) {
//             if (note.y <= 542 && note.y >= 538) {
//                 noteQuality = "Perfect";
//                 this.score += (10 * note.height);
//                 this.newComboScore()
//             } else if (note.y <= 546 && note.y >= 534) {
//                 noteQuality = "Great";
//                 this.score += (5  * note.height);
//                 this.newComboScore()
//             } else if (note.y <= 548 && note.y >= 532) {
//                 noteQuality = "Good";
//                 this.score += (2  * note.height);
//                 this.newComboScore()
//             }  else if (note.y >= 548 && note.y <= 554) {
//                 noteQuality = "Okay";
//                 this.score += 1;
//                 this.newComboScore()
//             } else if (note.y > 554 ) {
//                 noteQuality = "Miss"
//                 this.combo = 0
//             }
                 
//          }
    
//     }
        
// }

// class GameInstance {
//     constructor(songLength, songName, songArtist, songTrack) {
//         this.cnv = document.getElementById("myCanvas");
//         this.ctx = cnv.getContext("2d");
        
//         this.player.sync.start(0)

//         this.currentAudioTime = 0

//         this.endTime = songLength
//         this.lastTime = null
//         this.lastIdx = null
//         this.intervalPlay = null

//         this.songName = songName
//         this.songArtist = songArtist
//         this.songTrack = songTrack

//         this.checkHitLineY = 0;
//         this.noteSpeedPxPerSec = 0

//         this.vm = {
//             noteSpeed : 10,
//             playBackSpeed : 1
//         }
        

        
//         this.updateCurrentTime()
//     }

    
//     getInformation() {
//         this.songId = document.getElementById("song_select").value 
//         if (this.songId == "song_one") {
//             this.songName = "in the sea"
//             this.songArtist = "kenuske ushio"
//         }

//         if (this.songId == "song_two") {
//             this.songName = "Crab and Tap Water"
//             this.songArtist = "THORNAPPLE"
//         }
//     }

//     fillInformation () {
//         document.getElementById("song-info").innerHTML = `${this.songName} by ${this.songArtist}`
        
//         if (this.songName == "in the sea") {
//             this.player = Audio.loadSong("./audioTracks/in_the_sea_kensuke_ushio");
//             this.noteObjects = seaNote
//         } else if (this.songName == "Crab and Tap Water") {
//             this.player = Audio.loadSong("./audioTracks/Crab_and_Tap_Water_THORNAPPLE")
//             this.noteObjects = crabNote
//         }
//     }

//     async reposition() {
//         this.noteSpeedPxPerSec = 380 * this.vm.noteSpeed * this.vm.playBackSpeed;
//         this.noteDelay = (this.checkHitLineY / this.noteSpeedPxPerSec) * this.vm.playBackSpeed
//         await this.updateCurrentTime();
//         this.repositionNotes();
//     }

//     async repositionNotes() {
//         note.y = hitLineY - (note.time - currentAudioTime) * this.noteSpeedPxPerSec
//         Player.calculateScore()
//     }

//     async updateCurrentTime() {
//         this.currentAudioTime = Audio.getCurrentTime()

//     }

//     RunGame() {
//         this.getInformation()
//         window.location.href = "play.html"
//         this.fillInformation()
//         player = Player()
//         requestAnimationFrame(Track.draw()); {
//         }
            
        

//         window.location.href = "endscreen.html"

//     }
    
// }



// class Track {
//     constructor(vm, x, width) {
//         this.vm = vm
//         this.game = game
//         this.x = x
//         this.width = width
//         this.noteArray = []

//         //Control
//         this.dPressed = false;
//         this.fPressed = false;
//         this.jPressed = false;
//         this.kPressed = false;
//         this.isUserHolding = false

//         this.destroy = false
//     }

//     drawNotes() {
//         for (notes in this.noteObjects) {
//             if (notes.duration == 1) {
//                 BaseNote.drawSingleNote()
//             } else {
//                 HoldNote.drawHoldNote(note.duration)
//             }

//             this.reposition()
//             this.repositionNotes()
//         } 
        
//     }

//     draw() {
//         //Draw background
//         ctx.fillStyle = "black";
//         ctx.fillRect(0,0, cnv.width, cnv.height);
        
//         //Lanes
//         ctx.fillStyle = "rgb(27, 27, 27)"
//         ctx.fillRect(70, 0, 150, 650)
//         ctx.fillRect(240, 0, 150, 650)
//         ctx.fillRect(410, 0, 150, 650)
//         ctx.fillRect(580, 0, 150, 650)
    
//         // player control
//         ctx.fillStyle = "rgb(44, 44, 44)"

//         //Hit bar
//         ctx.strokeStyle = "rgb(211, 211, 211)"
//         ctx.lineWidth = 10
//         ctx.moveTo(0, 540);
//         ctx.lineTo(1000, 540);
//         ctx.stroke();

//         this.drawNotes()
//         this.checkInput()
    
//         requestAnimationFrame(this.draw());
//     }

//     checkInput() {
//         this.keydownHandler = (event) => {
//             if (event.code == "KeyD") {
//                 this.dPressed = true;
//                 ctx.fillRect(70, 0, 150, 650)
//                 Player.calculateScore()
                
//             }     

//             if (event.code == "KeyF") {
//                 this.fPressed = true;
//                 ctx.fillRect(240, 0, 150, 650)
//             }

//             if (event.code == "KeyJ") {
//                 this.jPressed = true;
//                 ctx.fillRect(410, 0, 150, 650)
//             }

//             if (event.code == "KeyK") {
//                 this.kPressed = true;
//                 ctx.fillRect(580, 0, 150, 650)
//             }
//         }

//         this.keyupHandler = (event) => {
//             if (event.code == "KeyD") {
//                 this.dPressed = false;
//             }
    
//             if (event.code == "KeyF") {
//                 this.fPressed = false;
//             }
    
//             if (event.code == "KeyJ") {
//                 this.jPressed = false;
//             }
    
//             if (event.code == "KeyK") {
//                 this.kPressed = false;
//             }
//         }
//     }
// }


// class Audio {
//     constructor() {
//         this.audioData = {
//             audioCtx: null,
//             analyser: null,
//             bufferLength: null,
//             dataArray: null
//         };
//         this.maxVolume = 0.8;
//         this.player = null;
//         this.muteBackground = false;
//     }

//     async loadSong(
//         songSrc, 
//         asBackground,
//         loadedCallBack,
//         finishedCallBack,
//         errorCallBack
//     ) {
//         this.player?.unload()
//         this.asBackground = asBackground

//         this.player = new Howl({
//             volume: this.muteBackground && asBackground ? 0 : this.maxVolume,
//             src: [songSrc],
//             loop: asBackground,
//         });

//         //Analyser node
//         let analyser = Howler.ctx.createAnalyser()
//         //Connect to masergrain
//         Howler.masterGain.connect(analyser);
//         analyser.fftSize = 256;

//         this.audioData.bufferLength = analyser.frequencyBinCount;
//         this.audioData.dataArray = new Uint8Array(this.audioData.bufferLength);
//         this.audioData.analyser = analyser
//         this.audioData.audioCtx = Howler.ctx;

//         if (asBackground) this.player.play();

//         this.player.on("load", () => {
//             if (loadedCallBack) loadedCallBack();
//         })

//         this.player.on("end", () => {
//             if (finishedCallBack) finishedCallBack();
//             if (asBackground) this.playBgm(this.player._src)
//         })
            
//         this.player.on("loaderror", () => {
//             if (errorCallBack) errorCallBack()
//         })
//     }

//     pause() {
//         this.player?.pause();
//     }

//     play() {
//         this.player?.pause();
//         this.player?.play();
//     }

//     getCurrentTime() {
//         return this.player ? this.player.seek() : 0;
//     }

//     getDuration() {
//         return this.player?.duration();
//     }

//     setRate(rate) {
//         this.player?.rate(rate);
//     }
// }
